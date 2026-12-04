"""Lists the requests in the bridge's queue: which are answered and which are still waiting."""
import json
import os
import re

QUEUE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "queue")
SAVED = os.path.join(os.path.dirname(os.path.abspath(__file__)), "saved")

for name in sorted(os.listdir(QUEUE)):
    found = re.fullmatch(r"(\d{4})\.meta\.json", name)
    if not found:
        continue
    number = found.group(1)
    try:
        with open(os.path.join(QUEUE, name), encoding="utf-8") as handle:
            meta = json.load(handle)
    except ValueError:
        meta = {}
    prompt = os.path.join(QUEUE, number + ".prompt.txt")
    answer = os.path.join(QUEUE, number + ".answer.txt")
    first = ""
    if os.path.exists(prompt):
        with open(prompt, encoding="utf-8", errors="replace") as handle:
            first = handle.read(110).replace("\n", " ")
    state = "answered %6d" % os.path.getsize(answer) if os.path.exists(answer) else "WAITING        " if os.path.exists(prompt) else "no prompt yet  "
    print("%s %-9s %-4s turns=%s images=%s effort=%-6s prompt=%6s  %s | %s" % (
        number, meta.get("site", "?"), meta.get("kind", "?"), meta.get("turns", "?"), meta.get("images", "?"),
        meta.get("effort", ""), meta.get("bytes", "?"), state, first[:80]))
if os.path.isdir(SAVED):
    for site in sorted(os.listdir(SAVED)):
        for name in sorted(os.listdir(os.path.join(SAVED, site))):
            print("saved: %s/%s  %d bytes" % (site, name, os.path.getsize(os.path.join(SAVED, site, name))))
