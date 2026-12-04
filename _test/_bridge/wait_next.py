"""Waits for the next unanswered request from one site, and prints the last turn of a request.

python wait_next.py next <site> [seconds]   waits up to that long (100 by default) and prints the request's number
python wait_next.py last <number>           prints only the final turn of a request that has several
"""
import json
import os
import re
import sys
import time

QUEUE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "queue")
sys.stdout.reconfigure(encoding="utf-8")


def waiting(site):
    for name in sorted(os.listdir(QUEUE)):
        found = re.fullmatch(r"(\d{4})\.prompt\.txt", name)
        if not found:
            continue
        number = found.group(1)
        if os.path.exists(os.path.join(QUEUE, number + ".answer.txt")) or os.path.exists(os.path.join(QUEUE, number + ".error.txt")):
            continue
        try:
            with open(os.path.join(QUEUE, number + ".meta.json"), encoding="utf-8") as handle:
                meta = json.load(handle)
        except (OSError, ValueError):
            continue
        if meta.get("site") == site:
            return number, meta
    return None, None


if sys.argv[1] == "next":
    site = sys.argv[2]
    longest = float(sys.argv[3]) if len(sys.argv) > 3 else 100
    began = time.time()
    while True:
        number, meta = waiting(site)
        if number:
            # The prompt file is written in one go, but give it a moment to land whole.
            time.sleep(1)
            print("WAITING %s site=%s kind=%s turns=%s images=%s bytes=%s" % (
                number, site, meta.get("kind"), meta.get("turns"), meta.get("images"), meta.get("bytes")))
            break
        if time.time() - began > longest:
            print("none yet for %s after %d seconds" % (site, longest))
            break
        time.sleep(2)
elif sys.argv[1] == "last":
    with open(os.path.join(QUEUE, sys.argv[2] + ".prompt.txt"), encoding="utf-8") as handle:
        text = handle.read()
    parts = re.split(r"(?m)^=== turn \d+ \(\w+\) ===\n", text)
    marks = re.findall(r"(?m)^=== turn \d+ \(\w+\) ===$", text)
    print("%d turns. The last one, %s:" % (len(marks), marks[-1] if marks else "the whole request"))
    print(parts[-1])
