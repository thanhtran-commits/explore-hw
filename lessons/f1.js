/* EXPLORE Homework — Lesson pack
 * Unit F · Lesson 1 — Family members (Listening & Speaking) · map: explore-unit-f/MAP-UNIT-F.md (approved 2026-11-26)
 * Story: Ben introduces his family (slides F1): mum Sue · dad Bill · sister Lucy · brother Tom · cousin Sam · grandma May · grandpa Nick · the dog.
 * Pictures: slides F1 (Canva) + handout F1 (homework "Color the correct option") + Ex6 Family Photo Hunt cards → assets/f1/img/ (built 2026-11-26).
 *   item-*  = one person (or a group) cut out, transparent · face-* = the slide portraits · gen-* = one generation in the empty living room
 *   buddy-* = NEW faces from the handout homework (he / she / it / they) · emma-* = Emma's family (Photo Hunt A1) · ask-eva-* = Eva's family tree (A2), one person ringed.
 * Language rules (sheet F1): mother = mum, father = dad, grandmother = grandma, grandfather = grandpa (speaking accepts both) ·
 *   pronoun + BE as one chunk ("buddy"): He is / She is / It is / They are / We are / I am / You are · Who…? answers are FULL sentences ("Dad!" is not enough).
 * Family words are `be` words: no -ing verb → "He is Eva's father." (owner = "Eva's", not graded: speech recognition mishears names).
 */
(function () {
  /* a family word: label = the word Kim says; say = what counts when the child speaks (leading space = the word starts there: " mother" ≠ "grandmother") */
  const W = (label, img, say) => ({ label, img: "item-" + img, be: true, say });
  /* who can it be? — Kim says only the pronoun + BE + "Ben's…": the picture that fits the pronoun (one / two, boy / girl, Ben inside or not) */
  const who = (say, a, b, c) => ({ say, opts: ["item-" + a, "item-" + b, "item-" + c], answer: 0 });
  const fam = (word, a, b, c) => ({ say: "Ben's " + word + ".", opts: ["face-" + a, "face-" + b, "face-" + c], answer: 0 });
  const BUDDY_Q = "He is, she is, it is, or they are?";

  window.LESSON = {
    id: "F1",
    unit: "Unit F · People around us",
    title: "Meet the Family",
    subtitle: "Lesson 1 · Family members",
    skills: ["L", "S"],
    img: "assets/f1/img/",
    aud: "assets/f1/audio/",
    finishLine: "Hooray! You met Ben's family!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "gen-kids",   awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "g-tomlucy",  awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fl-parents", awning: "#4aa3a2" }
    ],
    focus: {
      "scene-main": { x: 2, y: 4, w: 96, h: 92 }, "scene-family": { x: 2, y: 8, w: 96, h: 90 }, "scene-ben": { x: 36, y: 4, w: 30, h: 92 },
      "gen-grand": { x: 28, y: 4, w: 44, h: 94 }, "gen-parents": { x: 28, y: 4, w: 44, h: 94 }, "gen-kids": { x: 18, y: 26, w: 64, h: 72 },
      "g-tom": { x: 18, y: 6, w: 26, h: 92 }, "g-lucy": { x: 18, y: 6, w: 26, h: 92 }, "g-dog": { x: 16, y: 34, w: 30, h: 64 },
      "g-i": { x: 18, y: 6, w: 26, h: 92 }, "g-you": { x: 18, y: 6, w: 26, h: 92 },
      "fl-dad": { x: 30, y: 10, w: 34, h: 88 }, "fl-mum": { x: 36, y: 10, w: 34, h: 88 }
    },
    mapDeco: [
      { img: "face-dog", x: 74, y: 4, r: 8 },
      { img: "face-grandma", x: 6, y: 44, r: -8 },
      { img: "face-tom", x: 82, y: 78, r: 8 }
    ],

    /* ---------- Vocabulary: 7 family words (Set 1). Ben himself is not a word: he is "me" in his family ---------- */
    words: {
      mother:      W("mother",      "mum",     [" mother", " mum", " mom", " mummy", " mommy", " mam"]),
      father:      W("father",      "dad",     [" father", " dad", " daddy"]),
      sister:      W("sister",      "lucy",    [" sister", " sis"]),
      brother:     W("brother",     "tom",     [" brother", " bro"]),
      cousin:      W("cousin",      "sam",     [" cousin", " cuz"]),
      grandmother: W("grandmother", "grandma", [" grandmother", " grandma", " grand mother", " grand ma", " granny", " gran "]),
      grandfather: W("grandfather", "grandpa", [" grandfather", " grandpa", " grand father", " grand pa", " granddad", " grandad"])
    },
    /* the pairs the sheet warns about (STS Insights): mother/father, sister/brother, grandmother/grandfather (+ brother/cousin) */
    confusable: { mother: "father", father: "mother", sister: "brother", brother: "cousin", cousin: "brother", grandmother: "grandfather", grandfather: "grandmother" },

    /* Mental model: the family tree — three generations in Ben's living room (grandparents · parents · children) */
    street: {
      scene: "scene-tree",
      name: "Ben's family",
      carts: [
        { id: "grand",   name: "Grandparents", scene: "gen-grand",   foods: ["grandmother", "grandfather"], hot: { x: 9,  y: 36, w: 22, h: 60 } },
        { id: "parents", name: "Mum and dad",  scene: "gen-parents", foods: ["mother", "father"],           hot: { x: 39, y: 36, w: 22, h: 60 } },
        { id: "kids",    name: "The children", scene: "gen-kids",    foods: ["sister", "brother", "cousin"], hot: { x: 67, y: 50, w: 26, h: 46 } }
      ]
    },

    blocks: [
      {
        id: "vocab",
        name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Meet the family", skipLabel: "Go to the family ▶",
            cues: [
              { scene: "scene-ben", line: { text: "Hi! I'm Ben!", who: "kim" } },
              { scene: "scene-family", line: { text: "Look! My family!", who: "kim" } },
              { scene: "scene-tree", point: "cart:parents", line: { text: "Who are they? Let's find out!" } },

              { scene: "gen-parents", clear: true, food: "mother", wordFirst: true, line: { text: "This is Ben's mother. We can say mum!" } },
              { scene: "gen-parents", food: "father", wordFirst: true, line: { text: "This is Ben's father. We can say dad!" } },

              { scene: "gen-kids", clear: true, food: "sister", wordFirst: true, line: { text: "Lucy is Ben's sister. She is a girl." } },
              { scene: "gen-kids", food: "brother", wordFirst: true, line: { text: "Tom is Ben's brother. He is a boy." } },
              { scene: "gen-kids", food: "cousin", wordFirst: true, line: { text: "Sam is Ben's cousin. Not the same mum and dad!" } },

              { scene: "gen-grand", clear: true, food: "grandmother", wordFirst: true, line: { text: "This is Ben's grandmother. We can say grandma!" } },
              { scene: "gen-grand", food: "grandfather", wordFirst: true, line: { text: "This is Ben's grandfather. We can say grandpa!" } },

              { scene: "scene-tree", clear: true, line: { text: "Now it's your turn. Tap the family!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Meet the family", instruction: "Tap the family. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — Family photo (Ex1 Listen & choose): "Ben's mother." → 1 of 3 faces; the confusable pair is always there */
          { type: "pick", id: "v-p1", skill: "L", title: "Family photo", instruction: "Listen. Who is it? Tap the right face!",
            intro: "Let's look at Ben's family photos! Listen. Who is it? Tap the right face!",
            items: [
              fam("mother", "mum", "dad", "grandma"),
              fam("father", "dad", "mum", "grandpa"),
              fam("sister", "lucy", "tom", "mum"),
              fam("brother", "tom", "lucy", "sam"),
              fam("cousin", "sam", "tom", "lucy"),
              fam("grandmother", "grandma", "grandpa", "mum"),
              fam("grandfather", "grandpa", "grandma", "dad")
            ] },

          /* P2 · Speaking — Say it (Ex3 Family Flash Race): one family member → the word (mum / mother both count) */
          { type: "say", id: "v-p2", skill: "S", title: "Who is it?", instruction: "Who is it? Say the word!",
            intro: "Now it's your turn to talk! Look at Ben's family. Who is it? Say the word. I'm listening!",
            ask: "Who is it? Say it!", doneLine: "Well done! You know Ben's family!",
            items: ["mother", "brother", "grandfather", "cousin", "sister"] },

          { type: "recap", id: "v-recap", title: "Your family words", heading: "Family words" }
        ]
      },

      /* ============================ GRAMMAR: he / she / it / they / we / I / you + the BE buddy ============================ */
      {
        id: "grammar",
        name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "He, she, they…", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "g-tom", line: { text: "This is Tom. Tom is a boy. Tom is Ben's brother." } },
              { scene: "g-tom", strip: "<b>He</b> is a boy. <b>He</b> is Ben's brother.", line: { text: "Too many Toms! Tom… he! He is a boy. He is Ben's brother." } },

              { scene: "g-lucy", line: { text: "This is Lucy. Lucy is a girl." } },
              { scene: "g-lucy", strip: "<b>She</b> is a girl. <b>She</b> is Ben's sister.", line: { text: "Lucy… she! She is a girl. She is Ben's sister." } },

              { scene: "g-tomlucy", line: { text: "This is Tom and Lucy. Two people!" } },
              { scene: "g-tomlucy", strip: "<b>They</b> are brother and sister.", line: { text: "Tom and Lucy… they! They are brother and sister." } },

              { scene: "g-we", bubble: { text: "We are a family!", x: 58, y: 16 }, strip: "<b>We</b> are a family.", line: { text: "My dad, my mum and I… we! We are a family!", who: "kim" } },
              { scene: "g-we", strip: "Ben is in the group → <b>we</b> · Ben is not in the group → <b>they</b>", line: { text: "Ben is in the group: we. Ben is not in the group: they." } },

              { scene: "g-dog", strip: "<b>It</b> is very cute.", line: { text: "This is Ben's dog. The dog… it! It is very cute." } },
              { scene: "g-i", bubble: { text: "I am Ben!", x: 52, y: 14 }, strip: "<b>I</b> am Ben.", line: { text: "I am Ben!", who: "kim" } },
              { scene: "g-you", bubble: { text: "You are my friend!", x: 52, y: 14 }, strip: "<b>You</b> are my friend.", line: { text: "You are my friend!", who: "kim" } },

              { scene: "fl-dad", strip: "He … my dad.", line: { text: "He… my dad. Hmm! Something is missing!" } },
              { scene: "fl-dad", strip: "He <b class='m'>is</b> my dad.", line: { text: "He is my dad! He and is are buddies." } },
              { scene: "scene-family", strip: "he · she · it <b>is</b> &nbsp;·&nbsp; they · we · you <b>are</b> &nbsp;·&nbsp; I <b>am</b>",
                line: { text: "He is, she is, it is. They are, we are, you are. I am! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "He is", img: "g-tom", full: "He is a boy.", short: "He is a boy." },
              { chunk: "She is", img: "g-lucy", full: "She is a girl.", short: "She is a girl." },
              { chunk: "They are", img: "g-tomlucy", full: "They are brother and sister.", short: "They are brother and sister." },
              { chunk: "We are", img: "g-we", full: "We are a family.", short: "We are a family.", who: "kim" },
              { chunk: "It is", img: "g-dog", full: "It is very cute.", short: "It is very cute." },
              { chunk: "I am", img: "g-i", full: "I am Ben.", short: "I am Ben.", who: "kim" }
            ] },

          /* P1 · Listening — Who can it be? (Ex4 "Who is she?"): Kim stops after "Ben's…" → only the pronoun tells who it is.
           * Wrong pictures change ONE thing: one ↔ two people, boy ↔ girl, Ben in the group ↔ not. */
          { type: "pick", id: "g-p1", skill: "L", title: "Who can it be?", instruction: "Listen. He, she, it, they or we? Tap the picture!",
            intro: "Listen to the start of the sentence. He? She? They? Tap the picture that fits!",
            items: [
              who("She is Ben's…", "lucy", "tom", "tomlucy"),
              who("He is Ben's…", "tom", "lucy", "tomlucy"),
              who("They are Ben's…", "grandparents", "grandpa", "grandma"),
              who("She is Ben's…", "grandma", "grandpa", "grandparents"),
              who("He is Ben's…", "dad", "mum", "parents"),
              who("They are Ben's…", "parents", "dad", "mum"),
              who("It is Ben's…", "dog", "tom", "sam"),
              who("Ben says: We are a family!", "benparents", "parents", "tomlucy")
            ] },

          /* P2 · Speaking — Find my buddy (Ex5 + handout homework "Color the correct option", NEW faces):
           * the picture → the pronoun + its BE buddy. Only the chunk is checked: "He is!" · "They are!" */
          { type: "answer", id: "g-p2", skill: "S", title: "Find my buddy",
            intro: "Look at the picture. Say the buddies: he is, she is, it is, or they are!",
            beLine: "Look again! One boy, one girl, a thing, or more people?",
            items: [
              { s: "he",   img: "buddy-boy-football", foods: [], q: BUDDY_Q },
              { s: "she",  img: "buddy-girl-paint",   foods: [], q: BUDDY_Q },
              { s: "it",   img: "buddy-robot",        foods: [], q: BUDDY_Q },
              { s: "they", img: "buddy-boy-girl",     foods: [], q: BUDDY_Q },
              { s: "he",   img: "buddy-firefighter",  foods: [], q: BUDDY_Q },
              { s: "it",   img: "buddy-turtle",       foods: [], q: BUDDY_Q },
              { s: "she",  img: "buddy-doctor",       foods: [], q: BUDDY_Q },
              { s: "they", img: "buddy-three-kids",   foods: [], q: BUDDY_Q }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Who can it be?"], ["g-p2", "🗣️ Find my buddy"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk): Who is he / she? Who are they? ======================= */
      {
        id: "fl",
        name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Who is he?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "fl-dad", strip: "<span class='q'>Who is he?</span>", line: { text: "Look! Who is he?" } },
              { scene: "fl-dad", line: { text: "Dad!", who: "kim" } },
              { scene: "fl-dad", strip: "<span class='q'>Who is he?</span><br><b>He is</b> Ben's father.", line: { text: "A full sentence, please! He is Ben's father.", who: "kim" } },

              { scene: "fl-mum", strip: "<span class='q'>Who is she?</span>", line: { text: "Who is she?" } },
              { scene: "fl-mum", strip: "<span class='q'>Who is she?</span><br><b>She is</b> Ben's mother.", line: { text: "She is Ben's mother.", who: "kim" } },

              { scene: "fl-parents", strip: "<span class='q'>Who are they?</span>", line: { text: "And two people? Who are they?" } },
              { scene: "fl-parents", strip: "<span class='q'>Who are they?</span><br><b>They are</b> Ben's father and mother.", line: { text: "They are Ben's father and mother.", who: "kim" } },

              { scene: "fl-grandparents", strip: "<span class='q'>Who are they?</span><br><b>They are</b> Ben's grandpa and grandma.", line: { text: "Who are they? They are Ben's grandpa and grandma." } },

              { scene: "scene-family", strip: "<span class='q'>Who is he / she?</span> → <b>He is / She is</b> …<br><span class='q'>Who are they?</span> → <b>They are</b> …",
                line: { text: "Who is he? Who is she? Who are they? Answer with a full sentence. Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "fl-dad", q: "Who is he?", a: "He is Ben's father.", chunk: "He is" },
              { img: "fl-mum", q: "Who is she?", a: "She is Ben's mother.", chunk: "She is" },
              { img: "fl-parents", q: "Who are they?", a: "They are Ben's father and mother.", chunk: "They are" },
              { img: "fl-grandparents", q: "Who are they?", a: "They are Ben's grandpa and grandma.", chunk: "They are" }
            ] },

          /* P1 · Listening — Photo Hunt (Ex6, Emma's family = NEW faces): hear the question + answer → tap the person, the word goes there.
           * Six faces, five rounds: one too many (Emma's father). Mother ↔ grandmother and the boy are told apart by age / boy-girl only. */
          { type: "names", id: "f-p1", skill: "L", title: "Photo Hunt", hideName: true,
            instruction: "Listen. Who is it? Tap the right person!",
            intro: "This is Emma's family! Listen. Who is it? Tap the right person. The word goes there!",
            kids: [
              { id: "gpa", img: "emma-grandpa" }, { id: "gma", img: "emma-grandma" }, { id: "dad", img: "emma-dad" },
              { id: "mum", img: "emma-mum" }, { id: "emma", img: "emma-emma" }, { id: "bro", img: "emma-brother" }
            ],
            rounds: [
              { name: "Emma", kid: "emma", q: "Look! This is Emma. She is a girl.", a: "Hi! I'm Emma!" },
              { name: "mother", kid: "mum", q: "Who is she?", a: "She is Emma's mother." },
              { name: "brother", kid: "bro", q: "Who is he?", a: "He is Emma's brother." },
              { name: "grandfather", kid: "gpa", q: "Who is he?", a: "He is Emma's grandfather." },
              { name: "grandmother", kid: "gma", q: "Who is she?", a: "She is Emma's grandmother." }
            ] },

          /* P2 · Speaking — Answer Kim (Ex6 Photo Hunt A2: Eva's family tree, one person ringed): "Who is he?" → "He is Eva's father."
           * Checked: the pronoun + BE + the family word (dad / father both count). "Eva's" is not checked (names are misheard). */
          { type: "answer", id: "f-p2", skill: "S", title: "Answer Kim",
            intro: "This is Eva's family. Look at the red circle. Who is it? Answer with a full sentence!",
            moreLine: "Good! Say both people!", foodLine: "Look at the red circle. Who is it?",
            items: [
              { s: "he",   img: "ask-eva-dad",          foods: ["father"],      owner: "Eva's", q: "Who is he?" },
              { s: "she",  img: "ask-eva-grandma",      foods: ["grandmother"], owner: "Eva's", q: "Who is she?" },
              { s: "she",  img: "ask-eva-mum",          foods: ["mother"],      owner: "Eva's", q: "Who is she?" },
              { s: "she",  img: "ask-eva-cousin",       foods: ["cousin"],      owner: "Eva's", q: "Who is she?" },
              { s: "he",   img: "ask-eva-grandpa",      foods: ["grandfather"], owner: "Eva's", q: "Who is he?" },
              { s: "they", img: "ask-eva-grandparents", foods: ["grandfather", "grandmother"], q: "Who are they?", model: "They are Eva's grandpa and grandma." }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Photo Hunt"], ["f-p2", "💬 Answer Kim"]] }
        ]
      }
    ]
  };
})();
