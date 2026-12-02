/* Collect every spoken line of a unit's lesson packs (+ the engine's fixed Kim lines) for the Voice Pipeline.
 * usage: node tools/collect-unit-lines.js i2 i3 i4 i5             → tools/unit-lines.json  [{ id, voice, text }]
 *        node tools/collect-unit-lines.js --unit h h1 h2 h3      → tools/unit-lines-h.json (another unit: its own files, Unit I's stay as they are)
 * Lines already recorded (in any lessons/*.voice.js) are skipped; tools/reuse(-<unit>).json lists them with their file.
 * Spoken by:  narrator = line / prompt / model sentences;  kim = intros, instructions, Kim.say feedback, answers with who:"kim".
 */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const window = {};
global.window = window;
const argv = process.argv.slice(2);
let UNIT = "";
if (argv[0] === "--unit") { UNIT = argv[1]; argv.splice(0, 2); }
const LIST = argv[0] === "--list";
const lessons = argv.slice(LIST ? 1 : 0);
const SUF = UNIT && UNIT !== "i" ? "-" + UNIT : "";
const out = new Map();   // key "voice|text"
const add = (voice, text) => { if (!text) return; text = String(text).replace(/\s+/g, " ").trim(); if (text) out.set(voice + "|" + text, { voice, text }); };
const sayLine = (l, def = "narrator") => { if (!l) return; if (typeof l === "string") add(def, l); else if (l.text) add(l.who || def, l.text); };
const PRON = { he: "He's", she: "She's", it: "It's", i: "I'm", they: "They're", we: "We're", you: "You're" }, PR = { he: "He", she: "She", it: "It", i: "I" };
/* Unit G (engine answer): adjective words → "He is big." · got words → "He's got two hands." / "I've got…" */
const FULL = { he: "He is", she: "She is", it: "It is", i: "I am", they: "They are", we: "We are", you: "You are" }, PRON_GOT = { he: "He's", she: "She's", it: "It's", i: "I've" };

/* engine + add-on types: fixed lines Kim says */
["Great!", "Well done!", "Super!", "Yes!", "Listen!", "Good job!", "Super listening!", "Super reading!", "Super spelling!", "Great sentences!", "Great answer!",
 "Hmm… try again!", "Say it with me next time!", "I can't hear you. Say it again!", "Say it out loud. Then tap Check!", "What's this? Say it out loud!",
 "Tap a food and listen again!", "Eating or drinking? Try again!", "Yes or no? Look again!", "Look at the picture again. Try again!",
 "Look at the shadow again. Try again!", "Say it out loud. Then lift the lid!", "Look at him!", "Look at her!", "Look! It's you!",
 "Well done! Great sentences!", "Well done! You can ask and answer!", "Good! Say all the food on the plate!", "Don't forget “is”! Say the full sentence.",
 "Don't forget “am”! Say the full sentence.", "Full sentence, please! I'm eating…", "Full sentence, please! He's eating…", "Full sentence, please! She's eating…",
 "Say: Yes, he is!", "Say: Yes, she is!", "Say: No, he isn't!", "Say: No, she isn't!", "Great! Now tap “I'm ready!”", "Well done! You said all the food words!",
 "Grammar done!", "Let's Talk done!"].forEach((t) => add("kim", t));

eval(fs.readFileSync(path.join(root, "catalog.js"), "utf8"));
const CAT = window.CATALOG || {};
for (const id of lessons) {
  window.LESSON = null;
  eval(fs.readFileSync(path.join(root, "lessons", id + ".js"), "utf8"));
  const L = window.LESSON;
  const label = (w) => L.words[w].label;
  add("kim", L.finishLine);
  /* the unit's logo line (catalog logoSay) belongs to the unit's last lesson pack */
  const U_ = (CAT.units || []).find((u) => (u.lessons || []).some((l) => l.id.toLowerCase() === id));
  if (U_ && U_.logoSay && U_.lessons[U_.lessons.length - 1].id.toLowerCase() === id) add("kim", U_.logoSay);
  /* words with no recording of their own (Unit H on): the engine speaks the label (narrator) */
  Object.values(L.words).forEach((w) => { if (!w.audio && !w.phrase) add("narrator", w.label); });   /* phrase: answer-only words (H5 "a red T-shirt") */
  for (const b of L.blocks) for (const s of b.steps) {
    add("kim", s.intro); add("kim", s.instruction); add("kim", s.doneLine);
    add("kim", s.ask); add("kim", s.verbLine); add("kim", s.moreLine); add("kim", s.foodLine); add("kim", s.whoLine); add("kim", s.negLine); add("kim", s.posLine);   /* say: Kim's question · answer: hints (G whoLine, F5 polarity) */
    (s.rounds || []).forEach((r) => { add("narrator", r.q); add("kim", r.a); });   /* names: question, then Kim's answer */
    if (s.type === "done") add("kim", s.title);
    (s.cues || []).forEach((c) => sayLine(c.line));
    (s.cards || []).forEach((c) => { if (c.full) { add(c.who || "narrator", c.full); add(c.who || "narrator", c.short); } if (c.q) { add("narrator", c.q); add("kim", c.a); } });
    (s.items || []).forEach((it) => {
      if (typeof it !== "object") return;
      if (it.prompt) { [].concat(it.prompt.say || []).forEach((l) => sayLine(l)); }
      if (s.type === "pick") sayLine(it.say);
      [].concat(it.after || []).forEach((l) => sayLine(l));
      if (it.whyWrong) Object.values(it.whyWrong).forEach((t) => add("kim", t));
      add("kim", it.whoLine);   /* answer: per-item he/she/it hint (G5 robot) */
      if (s.type === "build") sayLine(it.say || { text: it.tiles.join(" ").replace(/\s+([.,?!])/g, "$1"), who: it.who });
      if (s.type === "answer") {
        add("kim", it.q);
        if (it.beLine || s.beLine) add("kim", it.beLine || s.beLine);   /* F1: the hint when the pronoun / BE is wrong */
        const join = (fs2) => fs2.map(label).join(" and ");
        /* the same verb as the engine's vOf: adj (G1 "big") → none · otherwise the word's verb (got, wearing…) · default eating */
        const vOf = (f) => (L.words[f].adj || L.words[f].be ? "" : L.words[f].verb || "eating");   /* be (F1 family words): "He is Eva's father." */
        const fs0 = it.foods || it.plate || [];
        const parts = it.short ? [] : it.parts || [{ verb: it.verb != null ? it.verb : fs0.length ? vOf(fs0[0]) : "", foods: fs0 }];
        const own = (fs2) => (it.owner ? it.owner + " " : "") + join(fs2);
        const sent = (p) => (p.verb === "got" ? `${PRON_GOT[it.s]} got ${join(p.foods)}.` : p.verb ? `${PRON[it.s]} ${p.verb} ${join(p.foods)}.` : p.foods.length ? `${FULL[it.s]} ${own(p.foods)}.` : `${FULL[it.s]}!`);
        add("narrator", it.model || it.short || parts.map(sent).join(" "));
        /* the "full sentence, please" hint uses the verb of the first thing (engine: answer judge) */
        const pv = parts.length ? parts[0].verb : "";
        if (!it.short && !(it.beLine || s.beLine)) add("kim", pv === "got" ? `Full sentence, please! ${PRON_GOT[it.s]} got…` : pv ? `Full sentence, please! ${PRON[it.s]} ${pv}…` : `Full sentence, please! ${FULL[it.s]}…`);
        /* short answers: the hint "Say: Yes, it has!" / "Say: No, he isn't!" (engine: judgeShort — is or has from the model answer) */
        if (it.short) { const aux = /\bhas(n'?t)?\b/i.test(it.short) ? "has" : /\bare(n'?t)?\b/i.test(it.short) ? "are" : "is"; add("kim", it.short.startsWith("Yes") ? `Say: Yes, ${it.s} ${aux}!` : `Say: No, ${it.s} ${aux}n't!`); }
      }
    });
    if (s.type === "lid") for (const sub of new Set(s.subjects)) for (const f of s.foods)
      add(sub === "i" ? "kim" : "narrator", `${PR[sub]}${sub === "i" ? "'m" : "'s"} ${L.words[f].verb || "eating"} ${label(f)}.`);
    (s.lines || []).forEach((l) => sayLine(l));
    (s.pages || []).forEach((pg) => sayLine(pg.line));   /* gaptext pages (v3) */
    (s.trays || []).forEach((t) => add("narrator", t.say || t.label));
    [].concat(s.after || []).forEach((l) => sayLine(l));
  }
  /* map + explore */
  L.plan.forEach((p) => { add("kim", `Tap ${p.label} to start!`); add("kim", `Great job! Now let's do ${p.label}!`); });
}
if (LIST) { process.stdout.write(JSON.stringify([...out.keys()])); process.exit(0); }
/* what is already recorded */
const rec = {};
for (const f of fs.readdirSync(path.join(root, "lessons")).filter((f) => f.endsWith(".voice.js"))) {
  window.VOICE = {}; eval(fs.readFileSync(path.join(root, "lessons", f), "utf8")); Object.assign(rec, window.VOICE);
}
const todo = [], reuse = {};
for (const [k, v] of out) { if (rec[k]) reuse[k] = rec[k]; else todo.push(v); }
/* another unit: number on from the takes it already has (assets/common/vo-<unit>/uNNN.mp3), so a new batch never overwrites them */
const voDir = path.join(root, "assets/common/vo-" + (UNIT || "i"));
const start = UNIT && fs.existsSync(voDir) ? Math.max(0, ...fs.readdirSync(voDir).map((f) => +(/^u(\d+)\.mp3$/.exec(f) || [0, 0])[1])) : 0;
todo.forEach((v, n) => (v.id = "u" + String(start + n + 1).padStart(3, "0")));
fs.writeFileSync(path.join(__dirname, "unit-lines" + SUF + ".json"), JSON.stringify(todo, null, 1));
fs.writeFileSync(path.join(__dirname, "reuse" + SUF + ".json"), JSON.stringify(reuse, null, 1));
console.log("lines:", out.size, "already recorded:", Object.keys(reuse).length, "to record:", todo.length);
