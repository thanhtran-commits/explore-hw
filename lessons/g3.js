/* EXPLORE Homework — Lesson pack
 * Unit G · Lesson 3 — Body parts (Listening & Speaking) · map: SOURCE_OF_TRUTH §11 (approved 2026-11-24 / 25)
 * No Let's Talk block (sheet G3: no new functional language — Thanh 11-24).
 * Pictures: G3 flashcards (17 parts, one / two), quick-check cards (who badges), slides p.55–59 → assets/g3/img/ (built 2026-11-25):
 *   scene-body = Bao in his room · cart-* = the camera zoomed on Bao (head / face / arms / legs) ·
 *   gc-<who>-<part> = Ex9-style card: the part + a round badge (boy, girl, teddy) · ph-* = An, Bao, Hana, the teddy, the pointing hand.
 * Language (sheet G3): head, face, hair, nose, mouth only one · arm, hand, leg, eye, ear, foot also two (foot → feet) ·
 *   hair is never counted · He's got = He has got, I've got = I have got (words with verb "got": the engine checks has/have + got).
 */
(function () {
  const W = (label, img, say) => ({ label, img: "item-" + img, verb: "got", say });
  const ALL = ["head", "hair", "face", "nose", "mouth", "eye", "eyes", "ear", "ears", "arm", "arms", "hand", "hands", "leg", "legs", "foot", "feet"];
  /* Which card?: hear a sentence → 1 of 3 cards; a wrong card changes the person OR the part / number */
  const card = (say, right, a, b) => ({ say, opts: [right, a, b].map((x) => "gc-" + x), answer: 0 });

  window.LESSON = {
    id: "G3",
    unit: "Unit G · Appearance & body",
    title: "Body Parts",
    subtitle: "Lesson 3 · Body parts",
    skills: ["L", "S"],
    img: "assets/g3/img/",
    aud: "assets/g3/audio/",
    finishLine: "Hooray! You know your body words!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "scene-body", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "ph-teddy",   awning: "#e8b33a" }
    ],
    focus: {
      "scene-body": { x: 30, y: 1, w: 40, h: 98 },
      "cart-head": { x: 20, y: 2, w: 60, h: 64 }, "cart-face": { x: 20, y: 2, w: 60, h: 66 },
      "cart-arms": { x: 4, y: 2, w: 92, h: 66 }, "cart-legs": { x: 20, y: 2, w: 60, h: 64 },
      "ph-an": { x: 30, y: 3, w: 40, h: 95 }, "ph-bao": { x: 30, y: 3, w: 40, h: 95 }, "ph-hana": { x: 30, y: 3, w: 40, h: 95 }, "ph-teddy": { x: 28, y: 3, w: 44, h: 95 }
    },
    mapDeco: [
      { img: "item-hand", x: 74, y: 4, r: 10 },
      { img: "item-foot", x: 6, y: 44, r: -8 },
      { img: "item-ear", x: 82, y: 78, r: 8 }
    ],

    /* Keywords with spaces = whole words ("arm" ≠ "arms"); the speech engine may hear "eye" as "I" */
    words: {
      head:  W("a head", "head", [" head"]),
      hair:  W("hair", "hair", [" hair"]),
      face:  W("a face", "face", [" face"]),
      nose:  W("a nose", "nose", [" nose", " knows"]),
      mouth: W("a mouth", "mouth", [" mouth"]),
      eye:   W("an eye", "eye", [" eye ", " an i ", " one i ", " an eye"]),
      eyes:  W("two eyes", "eyes", [" eyes", " two is ", " two ice"]),
      ear:   W("an ear", "ear", [" ear "]),
      ears:  W("two ears", "ears", [" ears"]),
      arm:   W("an arm", "arm", [" arm "]),
      arms:  W("two arms", "arms", [" arms"]),
      hand:  W("a hand", "hand", [" hand "]),
      hands: W("two hands", "hands", [" hands"]),
      leg:   W("a leg", "leg", [" leg "]),
      legs:  W("two legs", "legs", [" legs"]),
      foot:  W("a foot", "foot", [" foot"]),
      feet:  W("two feet", "feet", [" feet"])
    },
    /* STS Insights G3: arm–hand, leg–foot, head–face, one–two */
    confusable: { arm: "hand", arms: "arm", hand: "arm", hands: "hand", leg: "foot", legs: "leg", foot: "leg", feet: "foot",
      head: "face", face: "head", hair: "head", nose: "mouth", mouth: "nose", eye: "eyes", eyes: "eye", ear: "ears", ears: "ear" },

    /* Mental model: Bao in his room — four parts of the body (the hot spots on him, top to bottom) */
    street: {
      scene: "scene-body",
      name: "Bao",
      carts: [
        { id: "head", name: "Head",              scene: "cart-head", foods: ["head", "hair", "face", "mouth"],      hot: { x: 42.5, y: 0,    w: 15,   h: 14.6 } },
        { id: "face", name: "Eyes, ears & nose", scene: "cart-face", foods: ["eye", "eyes", "ear", "ears", "nose"], hot: { x: 42.5, y: 14.6, w: 15,   h: 14.6 } },
        { id: "arms", name: "Arms & hands",      scene: "cart-arms", foods: ["arm", "arms", "hand", "hands"],      hot: { x: 34.9, y: 29.5, w: 30.2, h: 27.5 } },
        { id: "legs", name: "Legs & feet",       scene: "cart-legs", foods: ["leg", "legs", "foot", "feet"],      hot: { x: 40.9, y: 61.5, w: 18.1, h: 36.3 } }
      ]
    },

    blocks: [
      {
        id: "vocab",
        name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Bao's body", skipLabel: "Go to Bao ▶",
            cues: [
              { scene: "scene-body", line: { text: "This is Bao. Let's learn the body words!" } },
              { scene: "cart-head", clear: true, food: "head", wordFirst: true, line: { text: "Bao has got a head." } },
              { scene: "cart-head", food: "hair", wordFirst: true, line: { text: "Hair. We don't count hair!" } },
              { scene: "cart-head", food: "face", wordFirst: true, line: { text: "A face." } },
              { scene: "cart-head", food: "mouth", wordFirst: true, line: { text: "A mouth." } },

              { scene: "cart-face", clear: true, food: "eye", wordFirst: true, line: { text: "One eye…" } },
              { scene: "cart-face", food: "eyes", wordFirst: true, line: { text: "two eyes!" } },
              { scene: "cart-face", food: "ear", wordFirst: true, line: { text: "One ear…" } },
              { scene: "cart-face", food: "ears", wordFirst: true, line: { text: "two ears!" } },
              { scene: "cart-face", food: "nose", wordFirst: true, line: { text: "And a nose." } },

              { scene: "cart-arms", clear: true, food: "arm", wordFirst: true, line: { text: "One arm…" } },
              { scene: "cart-arms", food: "arms", wordFirst: true, line: { text: "two arms!" } },
              { scene: "cart-arms", food: "hand", wordFirst: true, line: { text: "One hand…" } },
              { scene: "cart-arms", food: "hands", wordFirst: true, line: { text: "two hands!" } },

              { scene: "cart-legs", clear: true, food: "leg", wordFirst: true, line: { text: "One leg…" } },
              { scene: "cart-legs", food: "legs", wordFirst: true, line: { text: "two legs!" } },
              { scene: "cart-legs", food: "foot", wordFirst: true, line: { text: "One foot…" } },
              { scene: "cart-legs", food: "feet", wordFirst: true, line: { text: "two feet! Not foots. Feet!" } },

              { scene: "scene-body", clear: true, line: { text: "Now it's your turn. Tap Bao!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Bao's body", instruction: "Tap Bao. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — Pop the bubble (Ex5 Listen and circle): the confusable part / number is always there; not the class items */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop the bubble", instruction: "Listen. Pop the right bubble!",
            intro: "Let's play! Listen. One or two? Then pop the right bubble!",
            targets: ["hand", "eyes", "face", "arms", "foot", "hair", "legs", "ear"], options: 3 },

          /* P2 · Speaking — One or two? (Ex7): one part or two → say it; foot → feet */
          { type: "say", id: "v-p2", skill: "S", title: "One or two?", instruction: "One or two? Say it!",
            intro: "Now you talk! Look. One or two? Say it! I'm listening.",
            ask: "One or two? Say it!", doneLine: "Well done! You said all the body words!",
            items: ["feet", "arm", "hands", "eye", "ears", "leg"] },

          { type: "recap", id: "v-recap", title: "Your body words", heading: "Body words" }
        ]
      },

      /* ============================ GRAMMAR: I've got / He's got / She's got / It's got ============================ */
      {
        id: "grammar",
        name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "I've got · He's got", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "ph-an", line: { text: "Look! This is An. Listen!" } },
              { scene: "ph-an", strip: "<b>I have got</b> two arms.", line: { text: "I have got two arms!", who: "kim" } },
              { scene: "ph-an", strip: "<b class='m'>I've got</b> two arms.", line: { text: "I… have… I've! I've got two arms!", who: "kim" } },

              { scene: "ph-bao", strip: "<b>He has got</b> two legs.", line: { text: "And Bao? He has got two legs." } },
              { scene: "ph-bao", strip: "<b class='m'>He's got</b> two legs.", line: { text: "He… has… He's! He's got two legs." } },

              { scene: "ph-hana", strip: "<b class='m'>She's got</b> two ears.", line: { text: "Hana. She's got two ears." } },
              { scene: "ph-teddy", strip: "<b class='m'>It's got</b> a head.", line: { text: "And the teddy bear? It's got a head." } },

              { scene: "scene-body", strip: "<b>I've got</b> · <b>He's got</b> · <b>She's got</b> · <b>It's got</b>",
                line: { text: "I've got. He's got. She's got. It's got. Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "I've got", img: "ph-an", full: "I have got two arms.", short: "I've got two arms.", who: "kim" },
              { chunk: "He's got", img: "ph-bao", full: "He has got two legs.", short: "He's got two legs." },
              { chunk: "She's got", img: "ph-hana", full: "She has got two ears.", short: "She's got two ears." },
              { chunk: "It's got", img: "ph-teddy", full: "It has got a head.", short: "It's got a head." }
            ] },

          /* P1 · Listening — Which card? (Ex9 round 2): new pairs, not the class cards */
          { type: "pick", id: "g-p1", skill: "L", title: "Which card?", instruction: "Listen. Tap the right card!",
            intro: "Listen to the sentence. Who is it? What has he got? Tap the right card!",
            items: [
              card("She's got two hands.", "girl-hands", "boy-hands", "girl-arms"),
              card("He's got two ears.", "boy-ears", "girl-ears", "boy-eyes"),
              card("It's got a mouth.", "teddy-mouth", "teddy-nose", "boy-mouth"),
              card("He's got two legs.", "boy-legs", "boy-leg", "teddy-feet"),
              card("She's got two feet.", "girl-feet", "girl-foot", "teddy-feet"),
              card("It's got two eyes.", "teddy-eyes", "teddy-ears", "girl-eyes")
            ] },

          /* P2 · Speaking — Look and say (Ex9 round 1) + "It's you!" (instead of the My body video): has / have + got + the part */
          { type: "answer", id: "g-p2", skill: "S", title: "Look and say",
            intro: "Look at the card. Who is it? Say a full sentence: He's got… She's got… It's got…",
            moreLine: "Good! Now say the full sentence!", whoLine: "A boy: he. A girl: she. A teddy: it!",
            items: [
              { s: "he",  img: "gc-boy-eyes",   foods: ["eyes"],  q: "Look at him!" },
              { s: "she", img: "gc-girl-arms",  foods: ["arms"],  q: "Look at her!" },
              { s: "it",  img: "gc-teddy-head", foods: ["head"],  q: "Look at it!" },
              { s: "she", img: "gc-girl-nose",  foods: ["nose"],  q: "Look at her!" },
              { s: "he",  img: "gc-boy-hands",  foods: ["hands"], q: "Look at him!" },
              { s: "i",   img: "ph-me",         foods: ["eyes"],  alsoOk: ALL, q: "Look! It's you! Tell me about your body." }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Which card?"], ["g-p2", "🗣️ Look and say"]] }
        ]
      }
    ]
  };
})();
