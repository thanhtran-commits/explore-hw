/* EXPLORE Homework — Lesson pack
 * Unit F · Lesson 2 — Family members (cont.) (Reading & Writing) · map: explore-unit-f/MAP-UNIT-F.md (approved 2026-11-26), F2 plan approved 2026-11-30
 * Skills R, W only (decision #34). The word / sentence is read aloud only AFTER the answer (decision #36).
 * Pictures: Ben's family = F1's (@f1/img/item-*, face-*, gen-*, scene-tree) · new from the F2 slides / handout / stickers → assets/f2/img/ (built 2026-11-30):
 *   scene-album / scene-lineup = Ben and his family (slides 1, 3) · p-* = NEW faces for "man, woman, boy or girl?" (party guests Jack, Anna, Paul, Lila + Mia), upper body
 *   up-* = F1's family cut-outs, upper body (the trays + Ben's family cards: big enough to see old / young on a phone)
 *   party-* = the party (slides 67–73: Paul, Jack, Lila, Anna, Dan and Emma) · ex-* = Ex8 pictures without their text box
 *   mia-* = HW "A New Family" (handout p11), one person in the light; mia-parents = dad + mum.
 * Language (sheet F2): the family words are only READ and WRITTEN here (meaning + sound come from F1) · people words man / woman / boy / girl / baby / child / person ("It's a baby.")
 *   · possessives: focus my / your / his / her / X's; their / its / our only met · Error to train: he ↔ his, she ↔ her (WHO is named vs WHOSE it is).
 * Spelling: British "mum" (the handout mixes Mom / mum); grandma / grandpa as on the F2 stickers and homework.
 */
(function () {
  const F1 = (n) => "@f1/img/" + n;
  /* a family word: the F1 picture + the tricky letters (Ex5 Missing letters: the vowels) */
  const W = (label, img, spell, extra) => Object.assign({ label, img: F1("item-" + img), spell }, extra || {});
  /* a word that is only a word in a gap / a sorted card (not in the recap) */
  const T = (label) => ({ label });
  const S = (label, img, group) => ({ label, img, group });
  /* Label the album (Ex3): read the word → tap the face in Ben's album; a wrong face changes ONE thing (boy ↔ girl, or young ↔ old) */
  const album = (w, a, b) => ({ prompt: { text: words[w].label, say: { word: w } }, opts: [w, a, b].map((x) => ({ img: F1("face-" + FACE[x]) })), answer: 0 });
  const FACE = { mother: "mum", father: "dad", sister: "lucy", brother: "tom", cousin: "sam", grandma: "grandma", grandpa: "grandpa" };
  /* Whose is it? (Ex8 + the party reading): the picture + a sentence with a gap → 3 words; wrong = the other boy / girl word, or the WHO word (he / she) */
  const whose = (pic, text, right, w1, w2) => {
    const full = text.replace("___", right);
    return { prompt: { img: pic, text, say: full }, opts: [{ text: right }, { text: w1 }, { text: w2 }], answer: 0, fix: full };
  };
  /* Read and match (FL): the question → the answer; wrong = his / her for he / she (the F2 error), or the wrong person */
  const ask = (pic, q, right, wrong1, wrong2) => ({ prompt: { img: pic, text: q, say: [q, { text: right, who: "kim" }] },
    opts: [{ text: right }, { text: wrong1 }, { text: wrong2 }], answer: 0 });

  const words = {
    /* Set 1 — the family words (read + write) */
    mother:  W("mother",  "mum",     "m[o]th[e]r"),
    father:  W("father",  "dad",     "f[a]th[e]r"),
    sister:  W("sister",  "lucy",    "s[i]st[e]r"),
    brother: W("brother", "tom",     "br[o]th[e]r"),
    cousin:  W("cousin",  "sam",     "c[ou]s[i]n"),
    grandma: W("grandma", "grandma", "gr[a]ndm[a]"),
    grandpa: W("grandpa", "grandpa", "gr[a]ndp[a]"),
    /* People words (new) — trays of "Man, woman, boy or girl?" use the first four */
    man:     { label: "man",   img: "up-dad",  group: "man" },
    woman:   { label: "woman", img: "up-mum",  group: "woman" },
    boy:     { label: "boy",   img: "up-tom",  group: "boy" },
    girl:    { label: "girl",  img: "up-lucy", group: "girl" },
    baby:    { label: "baby", img: "item-baby" },
    child:   { label: "child", img: F1("item-tomlucy") },
    person:  { label: "person", img: F1("scene-family") },
    /* Man, woman, boy or girl? — the cards (NEW faces first) */
    "s-jack":    S("Jack is a man.",      "p-jack", "man"),
    "s-anna":    S("Anna is a woman.",    "p-anna", "woman"),
    "s-paul":    S("Paul is a boy.",      "p-paul", "boy"),
    "s-lila":    S("Lila is a girl.",     "p-lila", "girl"),
    "s-mia":     S("Mia is a girl.",      "p-mia",  "girl"),
    "s-grandpa": S("Grandpa is a man.",   "up-grandpa", "man"),
    "s-grandma": S("Grandma is a woman.", "up-grandma", "woman"),
    "s-sam":     S("Sam is a boy.",       "up-sam", "boy"),
    /* A New Family — the gap words (-c = capital letter at the start of a sentence) */
    he: T("he"), she: T("she"), his: T("his"), her: T("her"),
    "he-c": T("He"), "she-c": T("She"), "his-c": T("His"), "her-c": T("Her")
  };

  window.LESSON = {
    id: "F2",
    unit: "Unit F · People around us",
    title: "Read & Write: Family",
    subtitle: "Lesson 2 · Family members (cont.)",
    skills: ["R", "W"],
    img: "assets/f2/img/",
    aud: "assets/f2/audio/",
    finishLine: "Hooray! You can read and write about families!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "scene-album", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "party-lila",  awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "mia-family",  awning: "#4aa3a2" }
    ],
    focus: {
      "scene-album": { x: 8, y: 6, w: 44, h: 92 }, "scene-lineup": { x: 2, y: 6, w: 96, h: 90 },
      [F1("gen-grand")]: { x: 28, y: 4, w: 44, h: 94 }, [F1("gen-parents")]: { x: 28, y: 4, w: 44, h: 94 }, [F1("gen-kids")]: { x: 18, y: 26, w: 64, h: 72 },
      "party-paul": { x: 36, y: 14, w: 30, h: 84 }, "party-jack": { x: 30, y: 8, w: 40, h: 90 }, "party-lila": { x: 34, y: 10, w: 34, h: 88 },
      "party-anna": { x: 0, y: 6, w: 46, h: 92 }, "party-dan": { x: 30, y: 8, w: 40, h: 90 },
      "mia-family": { x: 2, y: 4, w: 96, h: 94 }
    },
    mapDeco: [
      { img: F1("face-grandpa"), x: 74, y: 4, r: 8 },
      { img: "item-baby", x: 6, y: 44, r: -8 },
      { img: F1("face-lucy"), x: 82, y: 78, r: 8 }
    ],

    words,
    confusable: { mother: "father", father: "mother", sister: "brother", brother: "sister", cousin: "brother", grandma: "grandpa", grandpa: "grandma",
      man: "boy", boy: "man", woman: "girl", girl: "woman", baby: "child", child: "baby", person: "child" },

    /* Mental model: Ben's family tree again (F1) — now we READ the words on the family */
    street: {
      scene: F1("scene-tree"),
      name: "Ben's family",
      carts: [
        { id: "grand",   name: "Grandparents", scene: F1("gen-grand"),   foods: ["grandma", "grandpa", "person"], hot: { x: 9,  y: 36, w: 22, h: 60 } },
        { id: "parents", name: "Mum and dad",  scene: F1("gen-parents"), foods: ["mother", "father", "man", "woman", "baby"], hot: { x: 39, y: 36, w: 22, h: 60 } },
        { id: "kids",    name: "The children", scene: F1("gen-kids"),    foods: ["sister", "brother", "cousin", "boy", "girl", "child"], hot: { x: 67, y: 50, w: 26, h: 46 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read and write the family words + people words ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the family words", skipLabel: "Go to the family ▶",
            cues: [
              { scene: "scene-album", line: { text: "Hi again! Remember my family?", who: "kim" } },
              { scene: F1("scene-tree"), point: "cart:parents", line: { text: "Let's read the family words!" } },
              { scene: F1("gen-parents"), clear: true, food: "mother", wordFirst: true, line: { text: "Mother. Look: O, then E." } },
              { scene: F1("gen-parents"), food: "father", wordFirst: true, line: { text: "Father. A, then E." } },
              { scene: F1("gen-kids"), clear: true, food: "sister", wordFirst: true, line: { text: "Sister. I, then E." } },
              { scene: F1("gen-kids"), food: "brother", wordFirst: true, line: { text: "Brother. O and E, like mother!" } },
              { scene: F1("gen-kids"), food: "cousin", wordFirst: true, line: { text: "Cousin. O and U together, then I." } },
              { scene: F1("gen-grand"), clear: true, food: "grandma", wordFirst: true, line: { text: "Grandma. Grand… ma!" } },
              { scene: F1("gen-grand"), food: "grandpa", wordFirst: true, line: { text: "Grandpa. Grand… pa!" } },
              { scene: "scene-lineup", clear: true, line: { text: "Now, more words! Look at Ben's family." } },
              { scene: "scene-lineup", food: "man", wordFirst: true, line: { text: "Grandpa is a man. Dad is a man, too!" } },
              { scene: "scene-lineup", food: "woman", wordFirst: true, line: { text: "Grandma is a woman. Mum is a woman, too!" } },
              { scene: "scene-lineup", food: "girl", wordFirst: true, line: { text: "Lucy is a girl." } },
              { scene: "scene-lineup", food: "boy", wordFirst: true, line: { text: "Tom is a boy." } },
              { scene: "party-dan", clear: true, food: "baby", wordFirst: true, line: { text: "Look! It's a baby!" } },
              { scene: "scene-lineup", clear: true, food: "child", wordFirst: true, line: { text: "A boy or a girl… a child!" } },
              { scene: "scene-lineup", food: "person", wordFirst: true, line: { text: "A man, a woman, a boy, a girl, a baby… each one is a person!" } },
              { scene: F1("scene-tree"), clear: true, line: { text: "Now tap the family. Read the words and listen!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the family words", instruction: "Tap the family. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Label the album (Ex3): the word → 1 of 3 faces in Ben's album */
          { type: "choose", id: "v-p1", skill: "R", title: "Label the album",
            intro: "Read the word. Who is it in Ben's album? Tap the right face!",
            items: [album("mother", "father", "grandma"), album("father", "mother", "grandpa"), album("sister", "brother", "mother"),
              album("brother", "sister", "father"), album("cousin", "brother", "sister"), album("grandma", "grandpa", "mother"), album("grandpa", "grandma", "father")] },

          /* P2 · Writing — Mixed-up letters (HW "Unscramble": T-R-F-A-H-E → FATHER) */
          { type: "spell", id: "v-p2", skill: "W", title: "Mixed-up letters",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [{ word: "mother", gaps: "all" }, { word: "sister", gaps: "all" }, { word: "grandpa", gaps: "all" },
              { word: "brother", gaps: "all" }, { word: "cousin", gaps: "all" }, { word: "father", gaps: "all" }] },

          /* P3 · Reading — Man, woman, boy or girl? (Ex6 Tick the box; child / person / baby / cousin left out: more than one answer) */
          { type: "sort", id: "v-p3", skill: "R", title: "Man, woman, boy or girl?", showWords: false,
            intro: "Look at the person. Read the boxes. Man, woman, boy or girl? Tap the right box!",
            trays: [{ id: "man", label: "MAN", start: "man", say: "A man: grandpa, dad, Jack." },
                    { id: "woman", label: "WOMAN", start: "woman", say: "A woman: grandma, mum, Anna." },
                    { id: "boy", label: "BOY", start: "boy", say: "A boy: Tom, Sam, Paul." },
                    { id: "girl", label: "GIRL", start: "girl", say: "A girl: Lucy, Lila, Mia." }],
            items: ["s-jack", "s-anna", "s-paul", "s-lila", "s-mia", "s-grandpa", "s-grandma", "s-sam"],
            after: ["Old or young? Then boy or girl!"], doneLine: "Well done!" },

          { type: "recap", id: "v-recap", title: "Your family words", heading: "Words to read",
            words: ["mother", "father", "sister", "brother", "cousin", "grandma", "grandpa", "man", "woman", "boy", "girl", "baby", "child", "person"],
            scores: [["v-p1", "📖 Label the album"], ["v-p2", "🔤 Mixed-up letters"], ["v-p3", "🧺 Man, woman, boy or girl?"]] }
        ]
      },

      /* ============================ GRAMMAR: he → his, she → her, they → their, I → my, you → your ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Whose is it?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "party-room", line: { text: "Hi again! Welcome to the party!", who: "kim" } },
              { scene: "party-room", line: { text: "Let's meet more people at the party!", who: "kim" } },
              { scene: "party-paul", strip: "<b>He</b> is Paul.", line: { text: "This is Paul. He is a boy." } },
              { scene: "party-paul", strip: "<b>His</b> toy car is red.", line: { text: "The toy car is Paul's. His toy car is red!" } },
              { scene: "party-paul", strip: "<b>He</b> → Paul · <b>his</b> → Paul's toy car", line: { text: "He: that's Paul. His: that's Paul's toy car." } },
              { scene: "party-lila", strip: "<b>She</b> is hugging <b>her</b> teddy bear.", line: { text: "This is Lila. She is hugging her teddy bear." } },
              { scene: "party-jack", strip: "This is <b>his</b> sister.", line: { text: "This is Jack. This is his sister." } },
              { scene: "party-anna", strip: "This is <b>her</b> brother.", line: { text: "This is Anna. This is her brother." } },
              { scene: "party-dan", strip: "This is <b>their</b> baby.", line: { text: "This is Dan and Emma, and this is their baby." } },
              { scene: "ex-pencil", strip: "<b>my</b> pencil · <b>your</b> pencil", line: { text: "I… my pencil. You… your pencil!" } },
              { scene: "ex-tshirt", strip: "<b>Ben's</b> T-shirt = <b>his</b> T-shirt", line: { text: "This is Ben's T-shirt. It's his T-shirt!" } },
              { scene: "party-room", strip: "he → <b>his</b> · she → <b>her</b> · they → <b>their</b> · I → <b>my</b> · you → <b>your</b>",
                line: { text: "He, his. She, her. They, their. I, my. You, your. Now tap and read!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "his toy car", img: "party-paul", full: "His toy car is red.", short: "His toy car is red." },
              { chunk: "her teddy bear", img: "party-lila", full: "She is hugging her teddy bear.", short: "She is hugging her teddy bear." },
              { chunk: "his sister", img: "party-jack", full: "This is his sister.", short: "This is his sister." },
              { chunk: "her brother", img: "party-anna", full: "This is her brother.", short: "This is her brother." },
              { chunk: "their baby", img: "party-dan", full: "This is their baby.", short: "This is their baby." },
              { chunk: "your pencil", img: "ex-pencil", full: "Is this your pencil?", short: "Is this your pencil?" }
            ] },

          /* P1 · Reading — Whose is it? (Ex8 + the party): 3 words; a wrong word is the other boy / girl word, or the WHO word */
          { type: "choose", id: "g-p1", skill: "R", title: "Whose is it?",
            intro: "Look and read. Which word fits the gap? Tap it!",
            items: [
              whose("party-paul", "This is Paul. ___ toy car is red.", "His", "Her", "He"),
              whose("party-lila", "This is Lila. ___ teddy bear is brown.", "Her", "His", "She"),
              whose("party-dan", "This is Dan and Emma. This is ___ baby.", "their", "they", "her"),
              whose("party-anna", "This is Anna. This is ___ brother.", "her", "his", "she"),
              whose("party-jack", "This is Jack. This is ___ sister.", "his", "her", "he"),
              whose("ex-pencil", "Is this ___ pencil, Ben?", "your", "my", "you"),
              whose("ex-bike", "I am Tom. This is ___ bike.", "my", "your", "I"),
              whose("ex-tshirt", "Look at Ben! This is ___ T-shirt.", "Ben's", "Ben", "he")
            ] },

          /* P2 · Writing — A New Family (HW Ex3): Mia's family, one person a page */
          { type: "gaptext", id: "g-p2", skill: "W", title: "A New Family", heading: "A New Family", wordsOnly: true,
            intro: "Read about Mia's family. Tap the word that fits the gap!",
            pages: [
              { img: "mia-mia", text: "This is Mia. {she-c|her-c,he-c} is 7 years old. She is hugging {her|his,she} teddy bear.",
                line: "This is Mia. She is 7 years old. She is hugging her teddy bear." },
              { img: "mia-leo", text: "This is Leo. He is Mia's brother. {he-c|his-c,she-c} is holding {his|her,he} ball.",
                line: "This is Leo. He is Mia's brother. He is holding his ball." },
              { img: "mia-mum", text: "This is Mia's mum. {her-c|she-c,his-c} name is Anna. She is carrying {her|his,she} bag.",
                line: "This is Mia's mum. Her name is Anna. She is carrying her bag." },
              { img: "mia-dad", text: "This is Mia's dad. {he-c|his-c,she-c} is reading {his|her,he} newspaper.",
                line: "This is Mia's dad. He is reading his newspaper." },
              { img: "mia-grandma", text: "This is Mia and Leo's grandma. {she-c|her-c,he-c} is knitting {her|his,she} scarf.",
                line: "This is Mia and Leo's grandma. She is knitting her scarf." }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Whose is it?"], ["g-p2", "✏️ A New Family"]] }
        ]
      },

      /* ============================ LET'S TALK: Who is he / she? Who are they? (F1, now read — no new FL in F2) ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "mia-leo", q: "Who is he?", a: "He is Mia's brother.", chunk: "He is" },
              { img: "mia-mum", q: "Who is she?", a: "She is Mia's mother.", chunk: "She is" },
              { img: "mia-parents", q: "Who are they?", a: "They are Mia's mum and dad.", chunk: "They are" }
            ] },

          /* P1 · Reading — Read and match: Mia's family (new faces); wrong = his / her for he / she, or the wrong person */
          { type: "choose", id: "f-p1", skill: "R", title: "Read and match", layout: "stack",
            intro: "Read the question. Tap the right answer!",
            items: [
              ask("mia-leo", "Who is he?", "He is Mia's brother.", "His is Mia's brother.", "She is Mia's brother."),
              ask("mia-mum", "Who is she?", "She is Mia's mother.", "Her is Mia's mother.", "She is Mia's grandmother."),
              ask("mia-dad", "Who is he?", "He is Mia's father.", "His is Mia's father.", "He is Mia's grandfather."),
              ask("mia-grandma", "Who is she?", "She is Mia's grandmother.", "Her is Mia's grandmother.", "He is Mia's grandmother."),
              ask("mia-mia", "Who is she?", "She is Leo's sister.", "Her is Leo's sister.", "She is Leo's brother."),
              ask("mia-parents", "Who are they?", "They are Mia's mum and dad.", "Their are Mia's mum and dad.", "He is Mia's mum and dad.")
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Read and match"]] }
        ]
      }
    ]
  };
})();
