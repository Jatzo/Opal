// A stand-in for the model, for a dry run of the kit way on this machine. It makes the tool believe it is
// connected, so the kit path runs from the description to the built page with no request sent anywhere.
// The read is answered by the tool's own demonstration. The plan is a fixed plan for a test bicycle workshop, held to
// whatever forms and type sets the tool offered. Each part of the build is cut from the hand-written test page,
// which draws its own centrepiece and takes nothing from the bakery page.
// It proves the plumbing only: it says nothing about what a real model writes from the same requests.
(() => {
  const never = new Promise(() => {});
  const log = (window.kitDryRun = { requests: [] });
  let parts = null;

  async function pageParts() {
    if (parts) return parts;
    const holder = document.createElement("template");
    holder.innerHTML = await (await fetch("_test/wheel-kit.html")).text();
    const main = holder.content.querySelector("main");
    const beats = [];
    for (const node of [...main.children]) {
      // Anything between two beats belongs to the beat after it.
      if (node.matches("section")) beats.push((beats.pending || "") + node.outerHTML), (beats.pending = "");
      else beats.pending = (beats.pending || "") + node.outerHTML;
    }
    const top = [...holder.content.children].filter((node) => node.matches("style, aside")).map((node) => node.outerHTML).join("\n");
    parts = [top + "\n" + beats[0], ...beats.slice(1)];
    return parts;
  }

  const offered = (prompt, heading) => {
    const block = prompt.split(heading)[1] || "";
    return block.split("\n\n")[0].split("\n").filter((line) => line.startsWith("- ")).map((line) => line.slice(2).split(/[.:]/)[0].trim());
  };

  const beat = (id, at, tone, name, head, layout) => ({ name, id, at, tone, head, layout, words: 100, proof: false, shows: "As the test page has it.", content: "As the test page has it.", photo: "", photos: [] });

  async function json(prompt, options) {
    log.requests.push({ kind: prompt.includes("THE FORMS OFFERED") ? "idea" : "read", bytes: prompt.length });
    if (!prompt.includes("THE FORMS OFFERED")) return window.SiteNotesDemo.createDemonstrationSample().json(prompt, options);
    const forms = offered(prompt, "THE FORMS OFFERED");
    const sets = offered(prompt, "THE TYPE SETS OFFERED");
    log.forms = forms;
    log.sets = sets;
    // The test page has a panel that stays on screen, so a form that keeps one is taken where one was offered.
    const stays = window.SiteNotesKit.FORMS.filter((form) => form.stays).map((form) => form.name);
    return {
      name: "Spoke and Stand", subject: "One full service at a bicycle workshop, from the counter to the test ride.",
      form: forms.find((form) => stays.includes(form)) || forms[0], why: "A service is one job with a fixed order, and the bike is the same bike all the way through.",
      type_set: sets[0], signature: "A wheel on a truing stand that comes true as you scroll.",
      centrepiece: { what: "A wheel on a truing stand with the job ticket beside it.", drawn: "An inline SVG of a wheel in a stand, with a gauge needle at its foot, and a six-line ticket.", moves: "The rim is marked round and the needle settles as the step rises. Ticket lines light at their step." },
      spine: { holds: "The step now, the wheel, the ticket and the booking button.", run: "the step of the job", reads: "number", action: "Book a service" },
      sections: [
        beat("in", "1", "dark", "Booked in", "One bike, one stand, one mechanic.", "words beside a short list"),
        beat("strip", "2", "light", "Stripped", "Everything comes off that hides a fault.", "three cards"),
        beat("true", "3", "dark", "Wheels trued", "Each wheel goes on the stand.", "words and two bars beside a question"),
        beat("cable", "4", "light", "Cables and pads", "What is fitted, and what it costs.", "a board of rows"),
        beat("ride", "5", "dark", "Test ride", "Nothing is signed off on the stand.", "four steps in a strip"),
        beat("home", "<script>alert(1)</script>", "sideways", "Ready", "Book it in.", "a pick list beside a form"),
      ],
      changed: "",
    };
  }

  async function sample(turns, options) {
    const asked = turns[turns.length - 1].content;
    const part = Number((/Part (\d+) of \d+/.exec(asked.slice(-1600)) || [])[1] || 1);
    log.requests.push({ kind: "part " + part, bytes: turns.map((turn) => turn.content).join("").length });
    const text = (await pageParts())[part - 1] || "";
    if (options && options.onText) options.onText({ text });
    return { text, truncated: false };
  }
  sample.json = json;

  window.claude = {
    use: (name) => (name === "sample" ? Promise.resolve(sample) : name === "db" || name === "user" ? Promise.reject(new Error("not in a dry run")) : never),
  };
})();
