// A stand-in for the app, for building on this machine through the bridge in _test/_bridge.
// Every request the tool would send to a model is handed to the bridge, which keeps it as a file and waits for
// an answer file. So a whole build runs through the tool's own requests, cleaning and checks, with the answers
// written outside the app. There is no browser to research with here, so research must be switched off.
(() => {
  const site = new URLSearchParams(location.search).get("site") || "site";
  const log = (window.bridgeRun = { site, asked: 0, answered: 0, saved: [] });
  const post = (path, body, signal) => fetch("/bridge/" + path, { method: "POST", body, signal });

  async function hand(kind, prompt, options) {
    const turns = typeof prompt === "string" ? null : prompt;
    const text = turns ? turns.map((turn, index) => "=== turn " + (index + 1) + " (" + turn.role + ") ===\n" + turn.content).join("\n\n") : prompt;
    const images = options && Array.isArray(options.images) ? options.images : [];
    const signal = options && options.signal;
    log.asked += 1;
    try {
      const made = await (await post("new?site=" + encodeURIComponent(site) + "&kind=" + kind + "&images=" + images.length + "&turns=" + (turns ? turns.length : 0) +
        "&effort=" + encodeURIComponent((options && options.effort) || "") + "&bytes=" + text.length, "", signal)).json();
      for (let index = 0; index < images.length; index += 1) {
        await post("image?id=" + made.id + "&k=" + index + "&type=" + encodeURIComponent(images[index].type || "image/jpeg"), images[index], signal);
      }
      const reply = await post("ask?id=" + made.id, text, signal);
      const words = await reply.text();
      if (!reply.ok) throw { code: "upstream_error", message: words.slice(0, 300) };
      log.answered += 1;
      return words;
    } catch (error) {
      if (error && error.name === "AbortError") throw { code: "cancelled" };
      throw error;
    }
  }

  async function sample(turns, options) {
    const text = await hand("text", turns, options);
    if (!text.trim()) throw { code: "empty_completion", message: "No text came back." };
    if (options && options.onText) options.onText({ text });
    return { text, truncated: false };
  }
  sample.json = async (prompt, options) => {
    const text = (await hand("json", prompt, options)).trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
    try { return JSON.parse(text); } catch (error) { throw { code: "invalid_json", message: "The answer was not JSON." }; }
  };
  sample.limits = async () => ({ maxPromptBytes: 262144, images: { maxCount: 4, maxInputBytes: 20000000, mediaTypes: ["image/png", "image/jpeg"] } });

  window.claude = {
    use: (name) => (name === "sample" ? Promise.resolve(sample)
      : name === "permissions" ? Promise.resolve({ request: async (names) => Object.fromEntries(names.map((entry) => [entry, "denied"])) })
      : name === "downloads" ? Promise.resolve({ save: async ({ filename, data }) => {
        await post("save?site=" + encodeURIComponent(site) + "&name=" + encodeURIComponent(filename), data instanceof Blob ? data : new Blob([String(data)]));
        log.saved.push(filename);
      } })
      : Promise.reject(new Error("not on the bridge"))),
  };
})();
