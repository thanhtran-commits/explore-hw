#!/usr/bin/env node
/* Voice lint — run BEFORE the Voice Pipeline (costs nothing): flags line texts a TTS may misread, and estimates the cost.
 * usage: node tools/voice-lint.js tools/unit-lines-<u>.json [--from u337]   (--from: only lines with id ≥ that one = the new ones)
 * Flags: "…" pauses, single letters / letter names, ALL-CAPS words, digits, abbreviations (Mr. / e.g.), brackets / slashes,
 * repeated words, very long lines, a missing end mark. A flag is a "look at it", not an error. */
const fs = require("fs");
const [file, ...rest] = process.argv.slice(2);
if (!file) { console.error("usage: node tools/voice-lint.js tools/unit-lines-<u>.json [--from uNNN]"); process.exit(1); }
const from = rest[rest.indexOf("--from") + 1];
let lines = JSON.parse(fs.readFileSync(file, "utf8"));
if (!Array.isArray(lines)) lines = lines.lines || Object.values(lines);
const num = (id) => +String(id).replace(/\D/g, "");
if (rest.includes("--from")) lines = lines.filter((l) => num(l.id) >= num(from));
const RULES = [
  [/…|\.\.\./, "“…” → TTS pauses / may sound unfinished; pace is not checked"],
  [/(^|[\s,(“"])[B-HJ-Z]([\s,.!?)”"]|$)/, "single capital letter → read as a letter name? (A and I are words)"],
  [/\b[A-Z]{2,}\b/, "ALL-CAPS word → may be spelled out"],
  [/(?<=\w[^.!?]*)\bAn\b|\bAn\b(?= (is|and|has|'s|says)\b)/, "the name An → may be read as the article “an”"],
  [/\d/, "digit → write the number as a word"],
  [/\b(Mr|Mrs|Ms|Dr|St|e\.g|i\.e|etc)\./i, "abbreviation with a dot → may pause / read oddly"],
  [/[()[\]{}\/\\|<>*_#]/, "bracket / slash / markup"],
  [/\b(\w+) \1\b/i, "repeated word"],
  [/^(?:\S+ ){3,}\S*[^.!?…"”)\s]$/, "no end mark (. ! ?) on a sentence (word cards like \"a head\" are fine)"],
  [/\b[B-HJ-Z]'?s\b/, "letter plural (Os / O's) → check it is read as the letter"],
];
let flagged = 0, chars = 0;
for (const l of lines) {
  chars += l.text.length;
  const hits = RULES.filter(([rx]) => rx.test(l.text)).map(([, why]) => why);
  if (l.text.length > 160) hits.push("long line (" + l.text.length + " chars) → harder to pace");
  if (hits.length) { flagged++; console.log(`${l.id} [${l.voice}] ${l.text}\n    ⚑ ${hits.join("\n    ⚑ ")}`); }
}
/* cost: ElevenLabs bills characters per call; with the 2026-11-26 pipeline expect ~1.4–1.6 calls a line (Unit G before: 1.74) */
console.log(`\n${lines.length} lines · ${flagged} flagged · ${chars.toLocaleString()} characters once · expect ~${Math.round(chars * 1.4).toLocaleString()}–${Math.round(chars * 1.6).toLocaleString()} billed`);
