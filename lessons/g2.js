/* EXPLORE Homework — Lesson pack
 * Unit G · Lesson 2 — The Look (Reading & Writing) · map: SOURCE_OF_TRUTH §11 (approved 2026-11-24)
 * Skills R, W only (decision #34). The word / sentence is read aloud only AFTER the answer (decision #36).
 * Pictures: the words and the party scenes are G1's (@g1/img/…, same guests); new pictures from the G2 slides → assets/g2/img/:
 *   kid-* = Ex7 sets (same person, one feature changed) on one height scale, regrouped so every wrong option differs in ONE thing
 *           and the right one is never the class answer · ph-* = Ex5 / Ex6 guests, the person in colour + a faded one to compare.
 * STS Insights G2: beautiful / young / ugly are hard to spell · "He tall." (no is) · he / she / it mixed up · capital letter + full stop.
 */
(function () {
  const G1 = (n) => "@g1/img/" + n;
  const W = (label, spell) => ({ label, spell, img: G1("item-" + label), adj: true, say: [" " + label] });
  const words = {
    big: W("big", "b[i]g"), small: W("small", "sma[ll]"), short: W("short", "sh[or]t"), tall: W("tall", "ta[ll]"),
    young: W("young", "y[ou]ng"), old: W("old", "[o]ld"), beautiful: W("beautiful", "b[eau]tiful"), ugly: W("ugly", "u[g]ly")
  };
  const CONF = { big: "small", small: "big", short: "tall", tall: "short", young: "old", old: "young", beautiful: "ugly", ugly: "beautiful" };
  /* third picture: a person the word is plainly NOT true for (Bao is small AND short, Kai is big AND young… so those never pair up) */
  const NEAR = { big: "tall", small: "old", short: "young", tall: "small", young: "ugly", old: "big", beautiful: "old", ugly: "big" };
  const readPick = (w) => ({ prompt: { text: w, say: { word: w } }, opts: [w, CONF[w], NEAR[w]].map((x) => ({ img: words[x].img })), answer: 0 });
  /* Read and choose: two sentences → 1 of 3 people; the other two differ in ONE thing (the size / height / age, or he / she / it) */
  const read2 = (sent, right, a, b) => ({ prompt: { text: sent, say: sent }, opts: [right, a, b].map((k) => ({ img: "kid-" + k })), answer: 0 });
  /* Read and stick (Ex9): the question + "Yes," / "No," are printed; the child picks the rest of the short answer */
  const stick = (pic, q, yes, s) => {
    const right = yes ? `${s} is.` : `${s} isn't.`;
    const wrongS = { he: "she", she: "he", it: s === "it" ? "he" : "it" }[s];
    return { prompt: { img: pic, text: `${q} ${yes ? "Yes," : "No,"} …`, say: [q, { text: `${yes ? "Yes" : "No"}, ${right}`, who: "kim" }] },
      opts: [{ text: right }, { text: yes ? `${wrongS} is.` : `${wrongS} isn't.` }, { text: yes ? `${s} isn't.` : `${s} is.` }], answer: 0,
      fix: `${yes ? "Yes" : "No"}, ${right}` };
  };
  const CAP = "Start with a big letter!", DOT = "Don't forget the full stop!", WHO = "A boy: he. A girl: she. A monster: it!";

  window.LESSON = {
    id: "G2",
    unit: "Unit G · Appearance & body",
    title: "Read & Write: The Look",
    subtitle: "Lesson 2 · Describing characters (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/g2/img/",
    aud: "assets/g2/audio/",
    finishLine: "Hooray! You can read and write about the party guests!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: G1("pair-short-tall"), awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "ph-bigman",          awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "ph-oldwoman",        awning: "#4aa3a2" }
    ],
    focus: {
      [G1("scene-main")]: { x: 1, y: 12, w: 98, h: 80 },
      [G1("pair-big-small")]: { x: 16, y: 4, w: 52, h: 94 }, [G1("pair-short-tall")]: { x: 14, y: 2, w: 58, h: 92 },
      [G1("pair-young-old")]: { x: 26, y: 2, w: 36, h: 94 }, [G1("pair-beautiful-ugly")]: { x: 22, y: 2, w: 52, h: 94 }
    },
    mapDeco: [
      { img: "kid-mon-small", x: 74, y: 4, r: 8 },
      { img: "kid-orange-small", x: 6, y: 44, r: -6 },
      { img: "kid-maroon-tall", x: 82, y: 78, r: 6 }
    ],

    words,
    confusable: CONF,
    street: {
      scene: G1("scene-main"),
      name: "The party",
      carts: [
        { id: "kb", name: "Kai & Bao",   scene: G1("pair-big-small"),      foods: ["big", "small"],      hot: { x: 2,  y: 20, w: 25, h: 68 } },
        { id: "hy", name: "Hana & Yuna", scene: G1("pair-short-tall"),     foods: ["short", "tall"],     hot: { x: 28, y: 22, w: 19, h: 66 } },
        { id: "jk", name: "Jin & Ken",   scene: G1("pair-young-old"),      foods: ["young", "old"],      hot: { x: 48, y: 12, w: 25, h: 75 } },
        { id: "mm", name: "Mei & Momo",  scene: G1("pair-beautiful-ugly"), foods: ["beautiful", "ugly"], hot: { x: 74, y: 38, w: 25, h: 52 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read and spell the 8 words ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the words", skipLabel: "Go to the party ▶",
            cues: [
              { scene: G1("scene-main"), line: { text: "Hi again! Let's read the words for the party guests!" } },
              { scene: G1("pair-big-small"), clear: true, food: "big", wordFirst: true, line: { text: "Big. B, I, G." } },
              { scene: G1("pair-big-small"), food: "small", wordFirst: true, line: { text: "Small has two Ls at the end." } },
              { scene: G1("pair-short-tall"), clear: true, food: "short", wordFirst: true, line: { text: "Short. O and R in the middle." } },
              { scene: G1("pair-short-tall"), food: "tall", wordFirst: true, line: { text: "Tall has two Ls, too!" } },
              { scene: G1("pair-young-old"), clear: true, food: "young", wordFirst: true, line: { text: "Young. Look! O and U." } },
              { scene: G1("pair-young-old"), food: "old", wordFirst: true, line: { text: "Old. O, L, D." } },
              { scene: G1("pair-beautiful-ugly"), clear: true, food: "beautiful", wordFirst: true, line: { text: "Beautiful is a long word. B, E, A, U… then tiful!" } },
              { scene: G1("pair-beautiful-ugly"), food: "ugly", wordFirst: true, line: { text: "Ugly. U, G, L, Y." } },
              { scene: G1("scene-main"), clear: true, line: { text: "Now tap the guests. Read the words and listen!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the words", instruction: "Tap the guests. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Read & match: the opposite word and a near word as the other pictures */
          { type: "choose", id: "v-p1", skill: "R", title: "Read & match",
            intro: "Read the word. Tap the right picture!",
            items: ["tall", "small", "old", "beautiful", "short", "big", "ugly", "young"].map(readPick) },

          /* P2 · Writing — Missing letters (Ex4 R4–R5, Ex5): one letter missing; beautiful has two */
          { type: "spell", id: "v-p2", skill: "W", title: "Missing letters",
            intro: "Look at the word. Tap the missing letter!",
            items: [
              { word: "tall", gaps: [1], decoys: "e" },
              { word: "small", gaps: [2], decoys: "o" },
              { word: "old", gaps: [0], decoys: "a" },
              { word: "ugly", gaps: [0], decoys: "a" },
              { word: "young", gaps: [4], decoys: "k" },
              { word: "big", gaps: [0], decoys: "d" },
              { word: "short", gaps: [4], decoys: "d" },
              { word: "beautiful", gaps: [4, 8], decoys: "dr" }
            ] },

          /* P3 · Writing — Mixed-up letters (HW Ex1: B-G-I → big) */
          { type: "spell", id: "v-p3", skill: "W", title: "Mixed-up letters",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [{ word: "young", gaps: "all" }, { word: "ugly", gaps: "all" }, { word: "short", gaps: "all" },
              { word: "small", gaps: "all" }, { word: "tall", gaps: "all" }, { word: "beautiful", gaps: "all" }] },

          { type: "recap", id: "v-recap", title: "Your party words", heading: "Party words to read",
            scores: [["v-p1", "📖 Read & match"], ["v-p2", "✏️ Missing letters"], ["v-p3", "🔤 Mixed-up letters"]] }
        ]
      },

      /* ============================ GRAMMAR: read and write He / She / It is + adjective ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Read the sentences", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: G1("ph-big"), strip: "<b>He is</b> big.", line: { text: "Let's read! He is big." } },
              { scene: G1("ph-big"), strip: "<b><u>H</u>e is</b> big<u>.</u>", line: { text: "A sentence starts with a big letter. And it ends with a full stop." } },
              { scene: G1("ph-tall"), strip: "<b>She is</b> tall.", line: { text: "She is tall." } },
              { scene: G1("ph-ugly"), strip: "<b>It is</b> ugly.", line: { text: "It is ugly." } },
              { scene: G1("ph-ugly"), strip: "<b>It <u>is</u></b> ugly.", line: { text: "Don't forget is! It is ugly." } },
              { scene: G1("scene-main"), strip: "<b>He is</b> … · <b>She is</b> … · <b>It is</b> …",
                line: { text: "He is. She is. It is. Now tap and read!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "He is", img: G1("ph-big"), full: "He is big.", short: "He is big." },
              { chunk: "She is", img: G1("ph-tall"), full: "She is tall.", short: "She is tall." },
              { chunk: "It is", img: G1("ph-ugly"), full: "It is ugly.", short: "It is ugly." }
            ] },

          /* P1 · Reading — Read and choose (Ex7): two sentences, three people; never the class answer */
          { type: "choose", id: "g-p1", skill: "R", title: "Read and choose",
            intro: "Read the sentences. Tap the right picture!",
            items: [
              read2("He is short. He is old.", "teal-oldshort", "teal-oldtall", "maroon-old"),
              read2("She is tall. She is young.", "maroon-tall", "maroon-short", "teal-tall"),
              read2("He is small. He is young.", "orange-small", "orange-big", "olive-small"),
              read2("She is big. She is old.", "olive-bigold", "olive-smallold", "orange-old"),
              read2("It is small. It is ugly.", "mon-small", "mon-big", "greenmon"),
              read2("She is tall. She is old.", "yellow-old", "yellow-tall", "maroon-old")
            ] },

          /* P2 · Writing — Build the caption (Ex8 + HW Ex2): the decoys are the G2 errors — small letter, no full stop, he / she / it */
          { type: "build", id: "g-p2", skill: "W", title: "Build the caption",
            intro: "Look at the picture. Build the sentence. Big letter first, full stop at the end!",
            items: [
              { img: "ph-bigman", tiles: ["He", "is", "big."], decoys: ["he", "It"], whyWrong: { he: CAP, It: WHO } },
              { img: "ph-tallwoman", tiles: ["She", "is", "tall."], decoys: ["tall", "He"], whyWrong: { tall: DOT, He: WHO } },
              { img: "ph-greenmon", tiles: ["It", "is", "big."], decoys: ["it", "He"], whyWrong: { it: CAP, He: WHO } },
              { img: "ph-vestman", tiles: ["He", "is", "old."], decoys: ["old", "She"], whyWrong: { old: DOT, She: WHO } },
              { img: "ph-shortgirl", tiles: ["She", "is", "short."], decoys: ["she", "It"], whyWrong: { she: CAP, It: WHO } },
              { img: "ph-tinymon", tiles: ["It", "is", "small."], decoys: ["small", "She"], whyWrong: { small: DOT, She: WHO } }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Read and choose"], ["g-p2", "✏️ Build the caption"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (short R&W review — decision #35) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: G1("ph-big"), q: "Is he big?", a: "Yes, he is.", chunk: "Yes, he is." },
              { img: G1("ph-short"), q: "Is she tall?", a: "No, she isn't.", chunk: "No, she isn't." },
              { img: G1("ph-ugly"), q: "Is it ugly?", a: "Yes, it is.", chunk: "Yes, it is." }
            ] },

          /* P1 · Reading — Read and stick (Ex9): new guests and questions */
          { type: "choose", id: "f-p1", skill: "R", title: "Read and stick",
            intro: "Look and read. Tap the right answer!",
            items: [
              stick("ph-jacketman", "Is he old?", false, "he"),
              stick("ph-oldwoman", "Is she old?", true, "she"),
              stick("ph-bellymon", "Is it small?", false, "it"),
              stick("ph-olivegirl", "Is she young?", true, "she"),
              stick("ph-glassesman", "Is he tall?", false, "he"),
              stick("ph-tinymon2", "Is it ugly?", true, "it")
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Read and stick"]] }
        ]
      }
    ]
  };
})();
