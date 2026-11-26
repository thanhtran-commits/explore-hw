/* EXPLORE Homework — Lesson pack
 * Unit G · Lesson 5 — Integrated revision: Party bags & guest book · map: SOURCE_OF_TRUTH §11 (approved 2026-11-24, content 2026-11-25)
 * Skills L, S, R, W. The guests arrive at Grandma Lan's door again: LOOKS (is) + BODY ('s got).
 * Pictures (built 2026-11-25 from the G5 slides + Ex10 cards → assets/g5/img/): door-* = the guests at the door (slides 1–9) ·
 *   ph-* = one Ex10 card guest on the washed garden (an opaque "photo") · zoom-* = the same picture, the camera close on one part ·
 *   scene-bags / scene-book / scene-board = the party bags, the guest book, the board game.
 * Reused: the 8 look words + kid-* guests (G1, one height scale), the body words (G3), An / the boy / the robot / the green monster (G4).
 * Red-circled class cards / handout pages are not used. New sentences / pairs: none is a class answer (Ex2, Ex6, Ex8, Ex9).
 * Language (sheet G5): LOOKS → is (He is big.) · BODY → 's got (He's got two big hands.) · Is …? Yes, … is. · Has … got? Yes, … has.
 * STS Insights G5: "He's got big" / "He is two big hands" (is ↔ 's got) · "Has he got…? Yes, he is." · "Yes, he's."
 */
(function () {
  const G1 = (n) => "@g1/img/" + n, G3 = (n) => "@g3/img/" + n, G4 = (n) => "@g4/img/" + n;
  /* look words: "He is big." — sayRx: the word must come right after is / 's and not before a body word, so
   * "He is two big hands" / "He's got two big hands" (the G5 errors) don't count, but "He is big. He's got two big hands." does (QA 2026-11-26) */
  const BODY = "hands?|mouth|head|ears?|eyes?|nose|feet|foot|legs?|arms?|hair|face|teeth|tooth|horns?|fingers?|toes?|tail", NOT_BODY = "\\b(?! (two |a )?(big |small )?(" + BODY + ")\\b)";
  /* "his big" = speech recognition for "he's big" (as BE_RX); "He is a big boy" / "It is an ugly monster" / "really really big" count too (QA round 2) */
  const A = (label) => ({ label, img: G1("item-" + label), adj: true, group: "looks", say: [" " + label],
    sayRx: ["(\\bis|'s|\\bhes|\\bshes|\\bits|\\bhis|\\bam|\\bare) ((very|so|really|a|an) )*" + label + NOT_BODY],
    nearRx: ["\\b" + label + NOT_BODY] });
  const B = (label, img) => ({ label, img: G3("item-" + img), verb: "got", group: "body", say: [" " + img] });
  /* gap words for the guest book: the body word alone ("two {small} {hands}") */
  const N = (img) => ({ label: img, img: G3("item-" + img), verb: "got", say: [" " + img] });
  const words = {
    big: A("big"), small: A("small"), short: A("short"), tall: A("tall"), young: A("young"), old: A("old"), beautiful: A("beautiful"), ugly: A("ugly"),
    head: B("a head", "head"), hair: B("hair", "hair"), nose: B("a nose", "nose"), mouth: B("a mouth", "mouth"),
    eyes: B("two eyes", "eyes"), ears: B("two ears", "ears"), arms: B("two arms", "arms"), hands: B("two hands", "hands"),
    legs: B("two legs", "legs"), feet: B("two feet", "feet"),
    /* Zoom out: the part the camera is close on (not "zoom-kai-hands": "i-hand" in a name makes it an object picture — isObj) */
    bighands: { label: "two big hands", img: "zoom-hands-kai", verb: "got", say: [" big hand"] },
    bigmouth: { label: "a big mouth", img: "zoom-momo-mouth", verb: "got", say: [" big mouth"] },
    bighead: { label: "a big head", img: "zoom-robot-head", verb: "got", say: [" big head"] },
    "hand-n": N("hand"), "hands-n": N("hands"), "ear-n": N("ear"), "ears-n": N("ears"), "eyes-n": N("eyes"), "head-n": N("head"),
    "mouth-n": N("mouth"), "nose-n": N("nose"), "foot-n": N("foot"), "feet-n": N("feet"), "legs-n": N("legs")
  };
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  /* Listen and circle (Ex2): two clues → 1 of 3 guests (one height scale); a wrong guest fits one clue, not both */
  const circle = (s1, s2, who, a, b) => ({ prompt: { say: [s1, s2] }, opts: [who, a, b].map((k) => ({ img: G1("kid-" + k) })), answer: 0 });
  /* Read and match (Ex8): two sentences (is + 's got) → 1 of 3 guests — G1 cut-outs on one height scale + kid-robot (small, G5) */
  const KID = (k) => (k === "robot" ? "kid-robot" : G1("kid-" + k));
  const match = (text, right, a, b) => ({ prompt: { text, say: text }, opts: [right, a, b].map((k) => ({ img: KID(k) })), answer: 0 });
  /* Does it match? (Ex10): hear the question + the answer → right for the picture AND the grammar? */
  const tf = (pic, q, a, ok, fix) => ({ prompt: { img: pic, say: [{ text: q }, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1,
    fixedOrder: true, fix: ok ? null : fix, after: ok ? null : [{ text: q }, { text: fix, who: "kim" }] });

  window.LESSON = {
    id: "G5",
    unit: "Unit G · Appearance & body",
    title: "Party Bags & Guest Book",
    subtitle: "Lesson 5 · Revision (Listening, Speaking, Reading & Writing)",
    skills: ["L", "S", "R", "W"],
    img: "assets/g5/img/",
    aud: "assets/g5/audio/",
    finishLine: "Hooray! You can talk about the party guests!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "scene-bags",  awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "ph-kai",      awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "scene-board", awning: "#4aa3a2" }
    ],
    focus: {
      /* the guest at the door: frame the guest (the word cards sit under the feet, above the caption) */
      ...Object.fromEntries(["lan", "kai", "bao", "jin", "ken", "hana", "yuna", "mei", "momo"].map((w) => ["door-" + w, { x: 14, y: 2, w: 56, h: 92 }])),
      "ph-kai": { x: 27, y: 3, w: 46, h: 95 }, "ph-momo": { x: 27, y: 3, w: 46, h: 95 }, "ph-robot": { x: 30, y: 3, w: 40, h: 95 },
      "ph-mei": { x: 30, y: 3, w: 40, h: 95 }, "ph-an": { x: 30, y: 3, w: 40, h: 95 }, "ph-ken": { x: 30, y: 3, w: 40, h: 95 }, "ph-yuna": { x: 30, y: 3, w: 40, h: 95 }
    },
    mapDeco: [
      { img: G1("kid-momo"), x: 74, y: 4, r: 8 },
      { img: G3("item-hands"), x: 6, y: 44, r: -8 },
      { img: G1("kid-kai"), x: 82, y: 78, r: 6 }
    ],

    words,
    confusable: { big: "small", small: "big", short: "tall", tall: "short", young: "old", old: "young", beautiful: "ugly", ugly: "beautiful",
      hands: "arms", arms: "hands", legs: "feet", feet: "legs", head: "hair", hair: "head", nose: "mouth", mouth: "nose", eyes: "ears", ears: "eyes" },

    blocks: [
      /* ============================ VOCABULARY: looks + body words ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "The guests are here!", skipLabel: "Go to the party bags ▶",
            cues: [
              { scene: "door-lan", line: { text: "It's Grandma Lan's party! Who's at the door?" } },
              { scene: "door-kai", clear: true, food: "big", wordFirst: true, line: { text: "It's Kai. Kai is big." } },
              { scene: "door-kai", food: "hands", wordFirst: true, line: { text: "Look! He's got two big hands." } },
              { scene: "door-bao", clear: true, food: "small", wordFirst: true, line: { text: "It's Bao. Bao is small." } },
              { scene: "door-jin", clear: true, food: "young", wordFirst: true, line: { text: "It's Jin. Jin is young." } },
              { scene: "door-ken", clear: true, food: "old", wordFirst: true, line: { text: "It's Mr Ken. He is old." } },
              { scene: "door-hana", clear: true, food: "short", wordFirst: true, line: { text: "It's Hana. Hana is short." } },
              { scene: "door-yuna", clear: true, food: "tall", wordFirst: true, line: { text: "It's Yuna. Yuna is tall." } },
              { scene: "door-mei", clear: true, food: "beautiful", wordFirst: true, line: { text: "It's Mei. Mei is beautiful." } },
              { scene: "door-momo", clear: true, food: "ugly", wordFirst: true, line: { text: "And Momo! Momo is ugly." } },
              { scene: "door-momo", food: "mouth", wordFirst: true, line: { text: "It's got a big mouth!" } },
              { scene: "scene-bags", clear: true, line: { text: "Look words: big, old, ugly. Body words: hands, mouth, feet. Let's pack the party bags!" } }
            ] },

          /* P1 · Reading — Pack the party bags (Ex6): a word card → the LOOKS bag or the BODY bag; new set, not the class cards */
          { type: "sort", id: "v-p1", skill: "R", title: "Pack the party bags", showWords: true,
            intro: "Read the word. Is it a look word or a body word? Tap the right bag!",
            trays: [{ id: "looks", label: "LOOKS", start: "tall", say: "Looks: tall, short, big, small…" }, { id: "body", label: "BODY", start: "head", say: "Body: head, nose, hands…" }],
            items: ["big", "small", "short", "young", "old", "ugly", "nose", "ears", "legs", "feet", "hands", "mouth"],
            after: ["Looks… He is big!", "Body… He's got two big hands!"], doneLine: "Well done! The bags are packed!" },

          /* P2 · Listening — Listen and circle (Ex2): two clues; each wrong guest fits only one (or none) */
          { type: "choose", id: "v-p2", skill: "L", title: "Listen and circle",
            instruction: "Listen to two sentences. Who is it?",
            intro: "Listen to two sentences. Who is it? Tap the guest!",
            items: [
              circle("He is young.", "He is tall.", "jin", "ken", "bao"),
              circle("She is young.", "She is short.", "hana", "yuna", "lan"),
              circle("He is old.", "He is tall.", "ken", "jin", "bao"),
              circle("It is big.", "It is ugly.", "momo", "kai", "mei"),
              circle("She is young.", "She is tall.", "yuna", "hana", "lan"),
              circle("He is young.", "He is big.", "kai", "bao", "momo"),
              circle("He is small.", "He is young.", "bao", "kai", "ken"),
              circle("She is young.", "She is beautiful.", "mei", "lan", "momo")
            ] },

          /* P3 · Writing — Look and complete (Ex5): one letter missing, or only the first and the last letter */
          { type: "spell", id: "v-p3", skill: "W", title: "Look and complete",
            intro: "Look at the picture. Tap the missing letters!",
            items: [{ word: "short", gaps: [2], decoys: "a" }, { word: "ugly", gaps: [1, 2], decoys: "i" }, { word: "small", gaps: [1, 2, 3], decoys: "e" },
              { word: "big", gaps: [1], decoys: "a" }, { word: "nose", gaps: [1, 2], decoys: "a" }, { word: "ears", gaps: [5, 6], decoys: "y" },
              { word: "legs", gaps: [5], decoys: "a" }, { word: "eyes", gaps: [5, 6], decoys: "a" }] },

          { type: "recap", id: "v-recap", title: "Your words", heading: "Looks and body words",
            words: ["big", "small", "short", "tall", "young", "old", "beautiful", "ugly", "head", "hair", "nose", "mouth", "eyes", "ears", "arms", "hands", "legs", "feet"],
            scores: [["v-p1", "🛍️ Pack the party bags"], ["v-p2", "👂 Listen and circle"], ["v-p3", "✏️ Look and complete"]] }
        ]
      },

      /* ============================ GRAMMAR: is (looks) or 's got (body) ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Is or 's got?", skipLabel: "Go to Zoom out ▶",
            cues: [
              { scene: "zoom-hands-kai", strip: "He's got two <b>big hands</b>.", line: { text: "Zoom in! He's got two big hands." } },
              { scene: "ph-kai", strip: "He <b>is</b> big.", line: { text: "Zoom out! It's Kai. He is big." } },
              { scene: "zoom-momo-mouth", strip: "It's got a <b>big mouth</b>.", line: { text: "Zoom in! It's got a big mouth." } },
              { scene: "ph-momo", strip: "It <b>is</b> ugly.", line: { text: "Zoom out! It's Momo. It is ugly." } },
              { scene: "ph-momo", strip: "LOOKS → <b>is</b> big · BODY → <b>'s got</b> a big mouth",
                line: { text: "Big, ugly, old: is. Hands, mouth, head: has got. Now you zoom in and zoom out!" } }
            ] },

          /* P1 · Speaking — Zoom out! (Ex3): close-up → "'s got + part", the whole guest → "is + look" (pairs, not shuffled) */
          { type: "answer", id: "g-p1", skill: "S", title: "Zoom out!", keepOrder: true,
            intro: "Zoom in: say the body part. Zoom out: say the look. Tap the mic and say a sentence!",
            whoLine: "A boy: he. A girl: she. A monster: it!",
            items: [
              { s: "he", img: "zoom-hands-kai",  foods: ["bighands"], q: "Zoom in! Look at his hands!" },
              { s: "he", img: "ph-kai",          foods: ["big"], alsoOk: ["young"], q: "Zoom out! Look at him!" },
              { s: "it", img: "zoom-momo-mouth", foods: ["bigmouth"], q: "Zoom in! Look at its mouth!" },
              { s: "it", img: "ph-momo",         foods: ["ugly"], alsoOk: ["big"], q: "Zoom out! Look at it!" },
              { s: "it", img: "zoom-robot-head", foods: ["bighead"], q: "Zoom in! Look at its head!" },
              { s: "it", img: "ph-robot",        foods: ["small"], alsoOk: ["short"], q: "Zoom out! Look at it!", whoLine: "A boy: he. A girl: she. A robot: it!" }
            ] },

          /* P2 · Reading — Read and match (Ex8): is + 's got → 1 of 3 guests; new sentences (the photo cards were too small in the option boxes) */
          { type: "choose", id: "g-p2", skill: "R", title: "Read and match",
            intro: "Read the two sentences. Tap the right guest!",
            items: [
              match("It is big. It's got a big mouth.", "momo", "kai", "robot"),
              match("He is young. He's got two big hands.", "kai", "bao", "ken"),
              match("He is old. He's got hair.", "ken", "kai", "robot"),
              match("It is small. It's got a big head.", "robot", "momo", "bao"),
              match("It is ugly. It's got a big nose.", "momo", "mei", "robot")
            ] },

          /* P3 · Writing — Guest book (Ex9): fill the gaps; new guests, not the class four (Kai, Yuna, Momo, Mr Ken) */
          { type: "gaptext", id: "g-p3", skill: "W", title: "The guest book", heading: "The guest book", wordsOnly: true,
            intro: "Read the guest book. Tap the word that fits the gap!",
            pages: [
              { img: G4("ph-an-small"), text: "This is An. She is {young|old,ugly}. She's got two {small|big,tall} {hands-n|hand-n,feet-n}.",
                line: "This is An. She is young. She's got two small hands." },
              { img: G4("ph-boy-big"), text: "This is a boy. He is {young|old,beautiful}. He's got two {big|small,short} {ears-n|ear-n,eyes-n}.",
                line: "This is a boy. He is young. He's got two big ears." },
              { img: G4("ph-robot-big"), text: "This is a robot. It's got a {big|small,old} {head-n|hands-n,feet-n}.",
                line: "This is a robot. It's got a big head." },
              { img: G4("ph-greenmon"), text: "This is a monster. It is {ugly|beautiful,young}. It's got a big {mouth-n|ears-n,legs-n} and two big {feet-n|foot-n,nose-n}.",
                line: "This is a monster. It is ugly. It's got a big mouth and two big feet." }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "🎤 Zoom out!"], ["g-p2", "📖 Read and match"], ["g-p3", "✏️ The guest book"]] }
        ]
      },

      /* ============================ LET'S TALK: Is …? or Has … got? ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Is or Has?", skipLabel: "Go to the game ▶",
            cues: [
              { scene: "ph-mei", strip: "<b>Is she</b> beautiful?", line: { text: "A look word? Ask: Is she beautiful?" } },
              { scene: "ph-mei", strip: "Yes, <b>she is</b>.", line: { text: "Yes, she is.", who: "kim" } },
              { scene: "ph-kai", strip: "<b>Has he got</b> two big hands?", line: { text: "A body word? Ask: Has he got two big hands?" } },
              { scene: "ph-kai", strip: "Yes, <b>he has</b>.", line: { text: "Yes, he has.", who: "kim" } },
              { scene: "ph-robot", strip: "<b>Has it got</b> a small head? · No, <b>it hasn't</b>.", line: { text: "Has it got a small head? No, it hasn't." } },
              { scene: "scene-board", strip: "<b>Is…?</b> → is / isn't · <b>Has… got?</b> → has / hasn't",
                line: { text: "Is? Answer is or isn't. Has? Answer has or hasn't. Let's play!" } }
            ] },

          /* P1 · Listening — Does it match? (Ex10): the question + Kim's answer → right for the picture and the grammar? */
          { type: "choose", id: "f-p1", skill: "L", title: "Does it match?", layout: "mark",
            intro: "Listen to the question and the answer. Is the answer right? Tap tick or cross!",
            items: [
              tf("ph-mei", "Is she beautiful?", "Yes, she is.", true),
              tf("ph-kai", "Has he got two big hands?", "Yes, he is.", false, "Yes, he has."),
              tf("ph-momo", "Is it ugly?", "No, it hasn't.", false, "Yes, it is."),
              tf("ph-robot", "Has it got a big head?", "Yes, it has.", true),
              tf("ph-ken", "Is he old?", "Yes, he's.", false, "Yes, he is."),
              tf("ph-an", "Is she old?", "No, she isn't.", true),
              tf("ph-momo", "Has it got a big mouth?", "No, it hasn't.", false, "Yes, it has."),
              tf("ph-yuna", "Is she young?", "Yes, she is.", true)
            ] },

          /* P2 · Speaking — Party board game (Ex10, the Race home shell): answer Kim, move to the cake */
          { type: "answer", id: "f-p2", skill: "S", title: "Party board game", board: true, home: "🎂", sNot: true,
            intro: "Kim asks. Answer: Yes, she is. No, it hasn't… Get to the cake!",
            items: [
              { s: "she", img: "ph-mei",   q: "Is she beautiful?",          short: "Yes, she is." },
              { s: "he",  img: "ph-kai",   q: "Has he got two small hands?", short: "No, he hasn't." },
              { s: "it",  img: "ph-momo",  q: "Is it ugly?",                short: "Yes, it is." },
              { s: "it",  img: "ph-robot", q: "Has it got a big head?",     short: "Yes, it has." },
              { s: "he",  img: "ph-ken",   q: "Is he young?",               short: "No, he isn't." },
              { s: "she", img: "ph-an",    q: "Is she young?",              short: "Yes, she is." },
              { s: "it",  img: "ph-momo",  q: "Has it got a big nose?",     short: "Yes, it has." },
              { s: "she", img: "ph-yuna",  q: "Is she old?",                short: "No, she isn't." }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Does it match?"], ["f-p2", "🎲 Party board game"]] }
        ]
      }
    ]
  };
})();
