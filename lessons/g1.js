/* EXPLORE Homework — Lesson pack
 * Unit G · Lesson 1 — Describing characters (Listening & Speaking) · map: explore-unit-g/MAP-UNIT-G.md (approved 2026-11-24)
 * Story: An and Grandma Lan's birthday party — the guests come in four opposite pairs (slides G1 p.5–9):
 *   Kai big / Bao small · Hana short / Yuna tall · Jin young / Mr. Ken old · Mei beautiful / Momo ugly (it).
 * Pictures: slides G1 (Canva) + sticker sheet Ex6 → assets/g1/img/ (built 2026-11-24, see SOURCE_OF_TRUTH changelog).
 *   kid-*  = one person on a common height scale (tall / short and big / small stay true from card to card)
 *   item-* = the word's person in colour + the opposite one faded beside (transparent: word cards, counters, recap)
 *   ph-*   = the same kind of pair on the blurred party room (an opaque "photo": grammar / Q&A cards and the speaking steps).
 * Language rules (sheet G1): beautiful → people only · ugly → "it" (Momo) only · short = height · full form "He is big." (no He's).
 * Voice: no recordings yet → every line / word is browser TTS until the Voice Pipeline makes lessons/g1.voice.js.
 */
(function () {
  const W = (label, say, extra) => Object.assign({ label, img: "item-" + label, adj: true, say }, extra || {});
  /* pick: hear one word → tap 1 of 2 guests (new pairs, not the class A/B pairs) */
  const ab = (word, a, b) => ({ say: word, opts: ["kid-" + a, "kid-" + b], answer: 0 });
  /* secret guest: two questions + answers → tap the one guest that fits both */
  const qa = (q, a) => [{ text: q }, { text: a, who: "kim" }];
  const secret = (who, opts, c1, c2) => ({ prompt: { say: [].concat(qa(...c1), qa(...c2)) }, opts: [who].concat(opts).map((k) => ({ img: "kid-" + k })), answer: 0, fix: "It's " + who[0].toUpperCase() + who.slice(1) + "!" });

  window.LESSON = {
    id: "G1",
    unit: "Unit G · Appearance & body",
    title: "Party Guests",
    subtitle: "Lesson 1 · Describing characters",
    skills: ["L", "S"],
    img: "assets/g1/img/",
    aud: "assets/g1/audio/",
    finishLine: "Hooray! You met all the party guests!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "pair-big-small",      awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "scene-table",         awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "scene-an-lan",        awning: "#4aa3a2" }
    ],
    focus: {
      "scene-main": { x: 1, y: 12, w: 98, h: 80 },
      "scene-welcome": { x: 10, y: 2, w: 48, h: 92 }, "scene-door": { x: 40, y: 4, w: 56, h: 94 },
      "pair-big-small": { x: 16, y: 4, w: 52, h: 94 }, "pair-short-tall": { x: 14, y: 2, w: 58, h: 92 },
      "pair-young-old": { x: 26, y: 2, w: 36, h: 94 }, "pair-beautiful-ugly": { x: 22, y: 2, w: 52, h: 94 },
      "scene-an-lan": { x: 30, y: 2, w: 32, h: 94 },
      "scene-table": { x: 18, y: 4, w: 64, h: 92 }, "scene-album": { x: 28, y: 20, w: 56, h: 78 }
    },
    mapDeco: [
      { img: "kid-momo", x: 74, y: 4, r: 8 },
      { img: "kid-bao", x: 6, y: 44, r: -6 },
      { img: "kid-yuna", x: 82, y: 78, r: 6 }
    ],

    /* ---------- Vocabulary: 8 appearance adjectives (adj → "He is big.", no -ing verb). Keywords with a leading space = whole word ("old" ≠ "cold") ---------- */
    words: {
      big:       W("big",       [" big"]),
      small:     W("small",     [" small"]),
      short:     W("short",     [" short"]),
      tall:      W("tall",      [" tall"]),
      young:     W("young",     [" young"]),
      old:       W("old",       [" old"]),
      beautiful: W("beautiful", [" beautiful"]),
      ugly:      W("ugly",      [" ugly"])
    },
    /* the opposite pairs + the near words children mix up (big/tall, small/short) */
    confusable: { big: "small", small: "big", short: "tall", tall: "short", young: "old", old: "young", beautiful: "ugly", ugly: "beautiful" },

    /* Mental model: the guests at the party, four pairs (left → right as in the group picture, slide p.11) */
    street: {
      scene: "scene-main",
      name: "The party",
      carts: [
        { id: "kb", name: "Kai & Bao",   scene: "pair-big-small",      foods: ["big", "small"],      hot: { x: 2,  y: 20, w: 25, h: 68 } },
        { id: "hy", name: "Hana & Yuna", scene: "pair-short-tall",     foods: ["short", "tall"],     hot: { x: 28, y: 22, w: 19, h: 66 } },
        { id: "jk", name: "Jin & Ken",   scene: "pair-young-old",      foods: ["young", "old"],      hot: { x: 48, y: 12, w: 25, h: 75 } },
        { id: "mm", name: "Mei & Momo",  scene: "pair-beautiful-ugly", foods: ["beautiful", "ugly"], hot: { x: 74, y: 38, w: 25, h: 52 } }
      ]
    },

    blocks: [
      {
        id: "vocab",
        name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Meet the guests", skipLabel: "Go to the party ▶",
            cues: [
              { scene: "scene-welcome", line: { text: "This is An. And this is her grandma, Grandma Lan." } },
              { scene: "scene-welcome", line: { text: "It's Grandma Lan's birthday party today!" } },
              { scene: "scene-door", line: { text: "Look! The guests are here. Hello, Kai! Hello, Bao!" } },

              { scene: "pair-big-small", clear: true, food: "big", wordFirst: true, line: { text: "Kai is big." } },
              { scene: "pair-big-small", food: "small", wordFirst: true, line: { text: "Bao is small." } },

              { scene: "pair-short-tall", clear: true, food: "short", wordFirst: true, line: { text: "Hana is short." } },
              { scene: "pair-short-tall", food: "tall", wordFirst: true, line: { text: "Yuna is tall." } },

              { scene: "pair-young-old", clear: true, food: "young", wordFirst: true, line: { text: "Jin is young." } },
              { scene: "pair-young-old", food: "old", wordFirst: true, line: { text: "Mr. Ken is old." } },

              { scene: "pair-beautiful-ugly", clear: true, food: "beautiful", wordFirst: true, line: { text: "Mei is beautiful." } },
              { scene: "pair-beautiful-ugly", food: "ugly", wordFirst: true, line: { text: "And Momo the monster? Momo is ugly!" } },

              { scene: "scene-main", clear: true, line: { text: "Now it's your turn. Tap the guests!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Meet the guests", instruction: "Tap the guests. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — Who's at the door? (Ex1 A/B party guests · HW Ex8): one word → 1 of 2 guests. New pairs, not the class ones */
          { type: "pick", id: "v-p1", skill: "L", title: "Who's at the door?", instruction: "Listen. Who is it? Tap the guest!",
            intro: "Knock, knock! Two guests are at the door. Listen to the word. Tap the right guest!",
            items: [
              ab("big", "momo", "bao"),
              ab("small", "bao", "kai"),
              ab("tall", "jeans", "hana"),
              ab("short", "hana", "yuna"),
              ab("young", "an", "lan"),
              ab("old", "ken", "jin"),
              ab("beautiful", "cream", "momo"),
              ab("ugly", "momo", "mei")
            ] },

          /* P2 · Speaking — Say it (Ex4 Word on beat): the guest in colour → the word */
          { type: "say", id: "v-p2", skill: "S", title: "Say it!", instruction: "Look at the guest. Say the word!",
            intro: "Now it's your turn to talk! Look at the guest in colour and say the word. I'm listening!",
            ask: "Look! Say the word.", doneLine: "Well done! You said all the words!",
            items: ["big", "tall", "old", "beautiful", "small"] },

          { type: "recap", id: "v-recap", title: "Your party words", heading: "Party words" }
        ]
      },

      /* ============================ GRAMMAR: He / She / It is + adjective ============================ */
      {
        id: "grammar",
        name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "He is · She is · It is", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "pair-big-small", focus: { x: 14, y: 4, w: 36, h: 94 }, line: { text: "Look at Kai. He is a boy." } },
              { scene: "pair-big-small", focus: { x: 14, y: 4, w: 36, h: 94 }, strip: "<b>He is</b> big.", line: { text: "He is big." } },

              { scene: "pair-short-tall", focus: { x: 46, y: 2, w: 28, h: 92 }, line: { text: "Look at Yuna. She is a girl." } },
              { scene: "pair-short-tall", focus: { x: 46, y: 2, w: 28, h: 92 }, strip: "<b>She is</b> tall.", line: { text: "She is tall." } },

              { scene: "pair-beautiful-ugly", focus: { x: 38, y: 2, w: 36, h: 94 }, line: { text: "And Momo? Momo is a monster." } },
              { scene: "pair-beautiful-ugly", focus: { x: 38, y: 2, w: 36, h: 94 }, strip: "<b>It is</b> ugly.", line: { text: "It is ugly." } },

              { scene: "scene-main", strip: "<b>He is</b> … · <b>She is</b> … · <b>It is</b> …",
                line: { text: "A boy: he is. A girl: she is. A monster: it is. Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "He is", img: "ph-big", full: "He is big.", short: "He is big." },
              { chunk: "She is", img: "ph-tall", full: "She is tall.", short: "She is tall." },
              { chunk: "It is", img: "ph-ugly", full: "It is ugly.", short: "It is ugly." }
            ] },

          /* P1 · Listening — Seat the guests (Ex6 Arrange the party guests): "Number one. He is big." → tap the guest, the seat number goes there.
           * Six guests, five seats: one guest too many (Bao). Each sentence fits ONE guest: he/she/it + the word. */
          { type: "names", id: "g-p1", skill: "L", title: "Seat the guests",
            instruction: "Listen. Who is it? Tap the guest!",
            intro: "Let's seat the guests at the table! Listen to the number and the sentence. Tap the right guest!",
            kids: [
              { id: "kai", img: "kid-kai" }, { id: "bao", img: "kid-bao" }, { id: "yuna", img: "kid-yuna" },
              { id: "hana", img: "kid-hana" }, { id: "ken", img: "kid-ken" }, { id: "momo", img: "kid-momo" }
            ],
            rounds: [
              { name: "Seat 1", kid: "kai", q: "Number one.", a: "He is big." },
              { name: "Seat 2", kid: "hana", q: "Number two.", a: "She is short." },
              { name: "Seat 3", kid: "momo", q: "Number three.", a: "It is ugly." },
              { name: "Seat 4", kid: "ken", q: "Number four.", a: "He is old." },
              { name: "Seat 5", kid: "yuna", q: "Number five.", a: "She is tall." }
            ] },

          /* P2 · Speaking — Pick and say (Ex5): a guest in colour → a full sentence. Other words that are true too count (alsoOk).
           * New pairs, not the class ones. Model = "He is small." (full form, slides p.36–38) */
          { type: "answer", id: "g-p2", skill: "S", title: "Pick and say",
            intro: "Look at the guest in colour. Say a full sentence: He is… She is… It is…",
            moreLine: "Good! Now say the full sentence!", whoLine: "A boy: he. A girl: she. A monster: it!",   /* "He is tall." for a girl → this, not "Full sentence, please!" */
            items: [
              { s: "he",  img: "ph-small",     foods: ["small"],     alsoOk: ["young", "short"],      q: "Look at him!" },
              { s: "she", img: "ph-jeans-hana", foods: ["tall"],      alsoOk: ["young", "beautiful"],  q: "Look at her!" },
              { s: "it",  img: "ph-momo-bao",   foods: ["big"],       alsoOk: ["ugly"],                q: "Look at it!" },
              { s: "he",  img: "ph-old",       foods: ["old"],       alsoOk: ["tall"],                q: "Look at him!" },
              { s: "she", img: "ph-lan-an",     foods: ["old"],       alsoOk: ["tall"],                q: "Look at her!" },
              { s: "she", img: "ph-cream-momo", foods: ["beautiful"], alsoOk: ["young", "small", "short"], q: "Look at her!" }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Seat the guests"], ["g-p2", "🗣️ Pick and say"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk): Is he / she / it …? — Yes, … is. / No, … isn't. ======================= */
      {
        id: "fl",
        name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Is he big?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "pair-big-small", focus: { x: 14, y: 4, w: 36, h: 94 }, strip: "<span class='q'>Is he big?</span>", line: { text: "Look at Kai. Is he big?" } },
              { scene: "pair-big-small", focus: { x: 14, y: 4, w: 36, h: 94 }, strip: "<span class='q'>Is he big?</span><br><b>Yes, he is.</b>", line: { text: "Yes, he is.", who: "kim" } },
              { scene: "pair-big-small", focus: { x: 14, y: 4, w: 36, h: 94 }, strip: "<span class='q'>Is he small?</span>", line: { text: "Is he small?" } },
              { scene: "pair-big-small", focus: { x: 14, y: 4, w: 36, h: 94 }, strip: "<span class='q'>Is he small?</span><br><b>No, he isn't.</b>", line: { text: "No, he isn't.", who: "kim" } },

              { scene: "scene-an-lan", focus: { x: 44, y: 2, w: 18, h: 94 }, strip: "<span class='q'>Is she young?</span>", line: { text: "Look at Grandma Lan. Is she young?" } },
              { scene: "scene-an-lan", focus: { x: 44, y: 2, w: 18, h: 94 }, strip: "<span class='q'>Is she young?</span><br><b>No, she isn't.</b>", line: { text: "No, she isn't.", who: "kim" } },

              { scene: "pair-beautiful-ugly", focus: { x: 38, y: 2, w: 36, h: 94 }, strip: "<span class='q'>Is it ugly?</span>", line: { text: "And Momo. Is it ugly?" } },
              { scene: "pair-beautiful-ugly", focus: { x: 38, y: 2, w: 36, h: 94 }, strip: "<span class='q'>Is it ugly?</span><br><b>Yes, it is.</b>", line: { text: "Yes, it is.", who: "kim" } },

              { scene: "scene-main", strip: "<span class='q'>Is he / she / it …?</span><br><b>Yes, he is.</b> · <b>No, she isn't.</b>",
                line: { text: "Answer yes or no. Then say he, she or it, and is or isn't. Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "ph-big", q: "Is he big?", a: "Yes, he is.", chunk: "Yes, he is." },
              { img: "ph-short", q: "Is she tall?", a: "No, she isn't.", chunk: "No, she isn't." },
              { img: "ph-ugly", q: "Is it ugly?", a: "Yes, it is.", chunk: "Yes, it is." }
            ] },

          /* P1 · Listening — Find the secret guest (Ex7): two questions + answers → the ONE guest that fits both (the first answer leaves two) */
          { type: "choose", id: "f-p1", skill: "L", title: "Find the secret guest",
            instruction: "Listen to the questions and answers. Who is the secret guest?",
            intro: "Who is the secret guest? Listen to two questions and two answers. Then tap the guest!",
            items: [
              secret("kai",  ["ken", "bao", "hana"],  ["Is he old?", "No, he isn't."],   ["Is he big?", "Yes, he is."]),
              secret("hana", ["lan", "yuna", "ken"],  ["Is she young?", "Yes, she is."], ["Is she tall?", "No, she isn't."]),   /* Hana, not An: An and Yuna look the same height (QA 2026-11-26) */
              secret("yuna", ["hana", "ken", "momo"], ["Is she short?", "No, she isn't."], ["Is she young?", "Yes, she is."]),
              secret("momo", ["mei", "kai", "bao"],   ["Is it big?", "Yes, it is."],     ["Is it ugly?", "Yes, it is."]),
              secret("jin",  ["ken", "bao", "kai"],   ["Is he young?", "Yes, he is."],   ["Is he tall?", "Yes, he is."]),
              secret("bao",  ["kai", "hana", "ken"],  ["Is he small?", "Yes, he is."],   ["Is he old?", "No, he isn't."])
            ] },

          /* P2 · Speaking — Answer Kim (HW Ex9): short answers, he / she / it, yes and no mixed. "Yes, she's." is not accepted */
          { type: "answer", id: "f-p2", skill: "S", title: "Answer Kim", sNot: true,   /* "No, she's not." counts too */
            intro: "Kim asks you a question. Answer: Yes, she is. Or: No, he isn't.",
            items: [
              { s: "she", img: "ph-jeans-hana", q: "Is she short?",     short: "No, she isn't." },
              { s: "he",  img: "ph-old",       q: "Is he young?",      short: "No, he isn't." },
              { s: "it",  img: "ph-momo-bao",   q: "Is it beautiful?",  short: "No, it isn't." },
              { s: "he",  img: "ph-small",     q: "Is he small?",      short: "Yes, he is." },
              { s: "she", img: "ph-an-lan",     q: "Is she young?",     short: "Yes, she is." },
              { s: "she", img: "ph-cream-momo", q: "Is she beautiful?", short: "Yes, she is." }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Find the secret guest"], ["f-p2", "💬 Answer Kim"]] }
        ]
      }
    ]
  };
})();
