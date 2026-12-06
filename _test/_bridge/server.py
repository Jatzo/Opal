"""A bridge for building with the tool on this machine, with no app behind it.

The tool's page is served from here. Each request it would send to a model is written to the queue folder as a
prompt file, with any pictures beside it, and the page is kept waiting until an answer file is put there. Files
the tool saves are written to the saved folder. It sends nothing anywhere else.

Run it with: python _test/_bridge/server.py   (from the tool's own folder)
"""
import json
import os
import re
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
QUEUE = os.path.join(HERE, "queue")
SAVED = os.path.join(HERE, "saved")
PORT = 8766
OWN_HOSTS = ("127.0.0.1:%d" % PORT, "localhost:%d" % PORT)
OWN_ORIGINS = tuple("http://" + host for host in OWN_HOSTS)
LONGEST_WAIT_SECONDS = 6 * 60 * 60
lock = threading.Lock()


def next_id():
    with lock:
        taken = [int(name[:4]) for name in os.listdir(QUEUE) if re.match(r"\d{4}\.", name)]
        number = (max(taken) + 1) if taken else 1
        open(os.path.join(QUEUE, "%04d.meta.json" % number), "w").close()
        return "%04d" % number


class Bridge(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def log_message(self, pattern, *args):
        if "/bridge/" in (self.path or ""):
            print(time.strftime("%H:%M:%S"), pattern % args, flush=True)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def reply(self, status, body, kind="text/plain; charset=utf-8"):
        data = body if isinstance(body, bytes) else body.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    # A page on another site can give its own name this machine's address. Its requests then carry that name as their
    # Host, so only requests addressed to this bridge by its own names are answered.
    def addressed_here(self):
        return self.headers.get("Host") in OWN_HOSTS

    def do_GET(self):
        if not self.addressed_here():
            return self.reply(403, "only this machine's own address is served")
        return super().do_GET()

    def do_HEAD(self):
        if not self.addressed_here():
            return self.reply(403, "only this machine's own address is served")
        return super().do_HEAD()

    def do_POST(self):
        if not self.addressed_here():
            return self.reply(403, "only this machine's own address is served")
        parsed = urlparse(self.path)
        query = {key: values[0] for key, values in parse_qs(parsed.query).items()}
        body = self.rfile.read(int(self.headers.get("Content-Length") or 0))
        # Any page open in the same browser can post to this port. Only the tool's own page, served from here, may.
        if self.headers.get("Origin") not in OWN_ORIGINS:
            return self.reply(403, "only the page served from here may post")
        # A request's number becomes part of a file name, so it is held to four digits everywhere it is used.
        if "id" in query and not re.fullmatch(r"\d{4}", query["id"]):
            return self.reply(400, "no such request")
        if parsed.path in ("/bridge/image", "/bridge/ask") and "id" not in query:
            return self.reply(400, "no request named")
        if parsed.path == "/bridge/image" and not re.fullmatch(r"\d{1,3}", query.get("k", "")):
            return self.reply(400, "no picture number")
        if parsed.path == "/bridge/new":
            number = next_id()
            with open(os.path.join(QUEUE, number + ".meta.json"), "w", encoding="utf-8") as handle:
                json.dump({"id": number, "at": time.strftime("%H:%M:%S"), **query}, handle)
            return self.reply(200, json.dumps({"id": number}), "application/json")
        if parsed.path == "/bridge/image":
            number, index = query["id"], int(query["k"])
            ending = "png" if "png" in query.get("type", "") else "jpg"
            with open(os.path.join(QUEUE, "%s.image-%d.%s" % (number, index, ending)), "wb") as handle:
                handle.write(body)
            return self.reply(200, "kept")
        if parsed.path == "/bridge/ask":
            number = query["id"]
            with open(os.path.join(QUEUE, number + ".prompt.txt"), "wb") as handle:
                handle.write(body)
            answer = os.path.join(QUEUE, number + ".answer.txt")
            failure = os.path.join(QUEUE, number + ".error.txt")
            waited = 0
            while waited < LONGEST_WAIT_SECONDS:
                for path, status in ((answer, 200), (failure, 500)):
                    # An answer is taken once it has stopped growing, so one still being written is not cut short.
                    if os.path.exists(path) and time.time() - os.path.getmtime(path) > 1.5:
                        with open(path, "rb") as handle:
                            return self.reply(status, handle.read())
                time.sleep(0.5)
                waited += 0.5
            return self.reply(504, "no answer came")
        if parsed.path == "/bridge/save":
            name = re.sub(r"[^\w.\- ]", "_", query.get("name", "saved"))
            site = re.sub(r"[^\w\-]", "_", query.get("site", "site"))
            os.makedirs(os.path.join(SAVED, site), exist_ok=True)
            with open(os.path.join(SAVED, site, name), "wb") as handle:
                handle.write(body)
            return self.reply(200, "saved")
        return self.reply(404, "not a bridge address")


if __name__ == "__main__":
    os.makedirs(QUEUE, exist_ok=True)
    os.makedirs(SAVED, exist_ok=True)
    print("Serving %s on http://127.0.0.1:%d" % (ROOT, PORT), flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), Bridge).serve_forever()
