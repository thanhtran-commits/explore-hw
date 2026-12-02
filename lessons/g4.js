/* EXPLORE Homework — Lesson pack
 * Unit G · Lesson 4 — Body features (Reading & Writing) · map: SOURCE_OF_TRUTH §11 (approved 2026-11-24 / 25)
 * Skills R, W only (decision #34). The word / sentence is read aloud only AFTER the answer (decision #36).
 * Pictures: the 17 body words, Bao and his room are G3's (@g3/img/…); new pictures from the G4 slides / handout / Ex9 kit → assets/g4/img/
 * (built 2026-11-25): rc-* = Ex7 pictures kept whole (the big / small size is drawn in each picture) · bc-<who>-<part> = the part + a round
 * badge (boy, girl, robot) for Look and build · ph-* = the robots, An's hands, the boy's ears, the green monster, on G3's room.
 * Language (sheet G4): a / two → big / small → the body word ("two big eyes", never "a big eyes") · Has he / she / it got…? Yes, … has. / No, … hasn't.
 * "Have you got…?" is not taught here (Thanh, map 11-24). Class slide typo: Ex7 / slides 67–68 "He's got a big eyes." — not used.
 * STS Insights G4: big / small in the wrong place · a / two · foot → feet · Has … got? answered with "is".
 */
(function () {
  const G3 = (n) => "@g3/img/" + n;
  const W = (label, img, spell) => ({ label, img: G3("item-" + img), verb: "got", spell, say: [" " + img] });
  const words = {
    head: W("a head", "head", "a h[ea]d"),   hair: W("hair", "hair", "h[ai]r"),   face: W("a face", "face", "a fa[c]e"),
    nose: W("a nose", "nose", "a nos[e]"),   mouth: W("a mouth", "mouth", "a m[ou]th"),
    eye: W("an eye", "eye", "an [eye]"),     eyes: W("two eyes", "eyes", "two [eye]s"),
    ear: W("an ear", "ear", "an [ea]r"),     ears: W("two ears", "ears", "two [ea]rs"),
    arm: W("an arm", "arm"),                 arms: W("two arms", "arms", "two arm[s]"),
    hand: W("a hand", "hand"),               hands: W("two hands", "hands", "two hand[s]"),
    leg: W("a leg", "leg"),                  legs: W("two legs", "legs", "two leg[s]"),
    foot: W("a foot", "foot", "a f[oo]t"),   feet: W("two feet", "feet", "two f[ee]t")
  };
  /* Look, read and circle (Ex5): the picture → 1 of 3 words; the wrong words are the near part or the other number */
  const circle = (w, a, b) => ({ prompt: { img: words[w].img, say: { word: w } }, opts: [w, a, b].map((x) => ({ text: words[x].label })), answer: 0 });
  /* Read and choose (Ex7): one sentence → 1 of 3 pictures; a wrong picture changes the size OR the part — never the class answers */
  const read1 = (sent, right, a, b) => ({ prompt: { text: sent, say: sent }, opts: [right, a, b].map((k) => ({ img: "rc-" + k })), answer: 0 });
  /* Read and answer (Ex10 + HW Ex3): Has … got? → has / hasn't; the third answer uses "is" (the G4 error) */
  const answer = (pic, q, s, yes) => {
    const right = yes ? `Yes, ${s} has.` : `No, ${s} hasn't.`;
    return { prompt: { img: pic, text: q, say: [q, { text: right, who: "kim" }] },
      opts: [{ text: right }, { text: yes ? `No, ${s} hasn't.` : `Yes, ${s} has.` }, { text: yes ? `Yes, ${s} is.` : `No, ${s} isn't.` }], answer: 0 };
  };
  const WHO = "A boy: he. A girl: she. A robot: it!", ORDER = "A or two first. Then big or small!";
  const TWO = (part) => `Two ${part}: two, not a!`;

  window.LESSON = {
    id: "G4",
    unit: "Unit G · Appearance & body",
    title: "Read & Write: Body",
    subtitle: "Lesson 4 · Body features (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/g4/img/",
    aud: "assets/g4/audio/",
    finishLine: "Hooray! You can read and write about big and small!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: G3("scene-body"), awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "ph-robots",      awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "ph-greenmon",    awning: "#4aa3a2" }
    ],
    focus: {
      [G3("scene-body")]: { x: 30, y: 1, w: 40, h: 98 },
      [G3("cart-head")]: { x: 20, y: 2, w: 60, h: 64 }, [G3("cart-face")]: { x: 20, y: 2, w: 60, h: 66 },
      [G3("cart-arms")]: { x: 4, y: 2, w: 92, h: 66 }, [G3("cart-legs")]: { x: 20, y: 2, w: 60, h: 64 },
      "ph-robot-big": { x: 27, y: 3, w: 46, h: 95 }, "ph-robot-small": { x: 27, y: 3, w: 46, h: 95 },
      "ph-an-small": { x: 27, y: 10, w: 46, h: 88 }, "ph-boy-big": { x: 27, y: 14, w: 46, h: 72 }, "ph-greenmon": { x: 30, y: 5, w: 40, h: 93 }
    },
    mapDeco: [
      { img: G3("item-nose"), x: 74, y: 4, r: 10 },
      { img: G3("item-feet"), x: 6, y: 44, r: -8 },
      { img: G3("item-eyes"), x: 82, y: 78, r: 8 }
    ],

    words,
    confusable: { arm: "hand", arms: "arm", hand: "arm", hands: "hand", leg: "foot", legs: "leg", foot: "leg", feet: "foot",
      head: "face", face: "head", hair: "head", nose: "mouth", mouth: "nose", eye: "eyes", eyes: "eye", ear: "ears", ears: "ear" },

    /* Mental model: Bao in his room again (G3) — now we READ the words on him */
    street: {
      scene: G3("scene-body"),
      name: "Bao",
      carts: [
        { id: "head", name: "Head",              scene: G3("cart-head"), foods: ["head", "hair", "face", "mouth"],      hot: { x: 42.5, y: 0,    w: 15,   h: 14.6 } },
        { id: "face", name: "Eyes, ears & nose", scene: G3("cart-face"), foods: ["eye", "eyes", "ear", "ears", "nose"], hot: { x: 42.5, y: 14.6, w: 15,   h: 14.6 } },
        { id: "arms", name: "Arms & hands",      scene: G3("cart-arms"), foods: ["arm", "arms", "hand", "hands"],      hot: { x: 34.9, y: 29.5, w: 30.2, h: 27.5 } },
        { id: "legs", name: "Legs & feet",       scene: G3("cart-legs"), foods: ["leg", "legs", "foot", "feet"],      hot: { x: 40.9, y: 61.5, w: 18.1, h: 36.3 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read and spell the body words ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the body words", skipLabel: "Go to Bao ▶",
            cues: [
              { scene: G3("scene-body"), line: { text: "Hi again! Let's read the body words on Bao!" } },
              { scene: G3("cart-head"), clear: true, food: "head", wordFirst: true, line: { text: "Head. E and A in the middle." } },
              { scene: G3("cart-head"), food: "hair", wordFirst: true, line: { text: "Hair. A and I." } },
              { scene: G3("cart-head"), food: "mouth", wordFirst: true, line: { text: "Mouth. O and U." } },
              { scene: G3("cart-face"), clear: true, food: "eye", wordFirst: true, line: { text: "Eye. E, Y, E." } },
              { scene: G3("cart-face"), food: "eyes", wordFirst: true, line: { text: "Two eyes. Add an S!" } },
              { scene: G3("cart-face"), food: "nose", wordFirst: true, line: { text: "Nose. Don't forget the E at the end." } },
              { scene: G3("cart-arms"), clear: true, food: "hands", wordFirst: true, line: { text: "Two hands. H, A, N, D, S." } },
              { scene: G3("cart-legs"), clear: true, food: "foot", wordFirst: true, line: { text: "Foot. Two O's." } },
              { scene: G3("cart-legs"), food: "feet", wordFirst: true, line: { text: "Two feet. Two E's! Not foots." } },
              { scene: G3("scene-body"), clear: true, line: { text: "Now tap Bao. Read the words and listen!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the body words", instruction: "Tap Bao. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Look, read and circle (Ex5): new sets, not the class twelve */
          { type: "choose", id: "v-p1", skill: "R", title: "Look, read and circle",
            intro: "Look at the picture. Read the words. Tap the right word!",
            items: [circle("feet", "foot", "legs"), circle("hand", "arm", "hands"), circle("ears", "eyes", "ear"), circle("face", "head", "nose"),
              circle("mouth", "nose", "face"), circle("arms", "hands", "arm"), circle("leg", "foot", "legs"), circle("hair", "head", "face")] },

          /* P2 · Writing — Mixed-up letters (Ex6): only the body word is mixed up; "two" stays */
          { type: "spell", id: "v-p2", skill: "W", title: "Mixed-up letters",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [{ word: "mouth", gaps: "all" }, { word: "eyes", gaps: [4, 5, 6, 7] }, { word: "hands", gaps: [4, 5, 6, 7, 8] },
              { word: "nose", gaps: "all" }, { word: "feet", gaps: [4, 5, 6, 7] }, { word: "head", gaps: "all" }] },

          /* P3 · Writing — First letter (HW Ex1): the first letter is there, write the rest */
          { type: "spell", id: "v-p3", skill: "W", title: "Finish the word",
            intro: "The first letter is there. Tap the other letters!",
            items: [{ word: "hand", gaps: [1, 2, 3], decoys: "e" }, { word: "ears", gaps: [5, 6, 7], decoys: "i" },
              { word: "leg", gaps: [1, 2], decoys: "a" }, { word: "face", gaps: [1, 2, 3], decoys: "s" },
              { word: "arms", gaps: [5, 6, 7], decoys: "n" }, { word: "hair", gaps: [1, 2, 3], decoys: "e" }] },

          { type: "recap", id: "v-recap", title: "Your body words", heading: "Body words to read",
            scores: [["v-p1", "📖 Look, read and circle"], ["v-p2", "🔤 Mixed-up letters"], ["v-p3", "✏️ Finish the word"]] }
        ]
      },

      /* ============================ GRAMMAR: a / two + big / small + body word ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Big or small?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "ph-robots", line: { text: "Look at the two robots! Let's read." } },
              { scene: "ph-robot-big", strip: "It's got a <b>big</b> head.", line: { text: "This robot. It's got a big head." } },
              { scene: "ph-robot-small", strip: "It's got a <b>small</b> head.", line: { text: "This robot. It's got a small head." } },
              { scene: "ph-hands", line: { text: "Look at An's hands. Big hands… small hands!" } },
              { scene: "ph-an-small", strip: "She's got two <b>small</b> hands.", line: { text: "Here, she's got two small hands." } },
              { scene: "ph-ears", line: { text: "And the boy's ears? Big ears… small ears!" } },
              { scene: "ph-boy-big", strip: "He's got two <b>big</b> ears.", line: { text: "He's got two big ears!" } },
              { scene: "ph-boy-big", strip: "He's got <u>two</u> <b>big</b> <u>ears</u>.", line: { text: "Two, then big, then ears. Two big ears!" } },
              { scene: "ph-robots", strip: "<u>a</u> / <u>two</u> → <b>big</b> / <b>small</b> → head, ears…",
                line: { text: "A or two. Then big or small. Then the body word. Now tap and read!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "a big head", img: "ph-robot-big", full: "It's got a big head.", short: "It's got a big head." },
              { chunk: "a small head", img: "ph-robot-small", full: "It's got a small head.", short: "It's got a small head." },
              { chunk: "two small hands", img: "ph-an-small", full: "She's got two small hands.", short: "She's got two small hands." },
              { chunk: "two big ears", img: "ph-boy-big", full: "He's got two big ears.", short: "He's got two big ears." }
            ] },

          /* P1 · Reading — Read and choose (Ex7): new sentences; the wrong pictures differ in the size OR the part */
          { type: "choose", id: "g-p1", skill: "R", title: "Read and choose",
            intro: "Read the sentence. Tap the right picture!",
            items: [
              read1("I've got a small nose.", "smallnose", "bignose", "smallfeet"),   /* not smallmouth: that card shows a small nose too; not smallhands: already the distractor in 3 items (QA 2026-11-26) */
              read1("It's got a big head.", "robot-bighead", "robot-smallhead", "bigarms"),
              read1("She's got two big hands.", "bighands", "smallhands", "bigfeet"),
              read1("He's got two small eyes.", "smalleyes", "bigeyes", "smallnose"),
              read1("It's got two small arms.", "smallarms", "bigarms", "smallhands"),
              read1("He's got two small feet.", "smallfeet", "bigfeet", "smallhands")
            ] },

          /* P2 · Writing — Look and build (Ex8): who → a / two → big / small → part; decoys = the G4 errors */
          { type: "build", id: "g-p2", skill: "W", title: "Look and build",
            intro: "Look at the card. Who is it? Build the sentence!",
            items: [
              { img: "bc-boy-bignose", tiles: ["He's got", "a", "big", "nose."], decoys: ["two", "She's got"],
                whyWrong: { two: "One nose: a nose!", "She's got": WHO, big: ORDER } },
              { img: "bc-girl-smallhands", tiles: ["She's got", "two", "small", "hands."], decoys: ["a", "hand."],
                whyWrong: { a: TWO("hands"), "hand.": "Two hands: add an S!", small: ORDER } },
              { img: "bc-robot-bigarms", tiles: ["It's got", "two", "big", "arms."], decoys: ["He's got", "a"],
                whyWrong: { "He's got": WHO, a: TWO("arms"), big: ORDER } },
              { img: "bc-boy-smalleyes", tiles: ["He's got", "two", "small", "eyes."], decoys: ["a", "eye."],
                whyWrong: { a: TWO("eyes"), "eye.": "Two eyes: add an S!", small: ORDER } },
              { img: "bc-girl-bigfeet", tiles: ["She's got", "two", "big", "feet."], decoys: ["foot.", "a"],
                whyWrong: { "foot.": "Two feet. Not foot: feet!", a: TWO("feet"), big: ORDER } }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Read and choose"], ["g-p2", "✏️ Look and build"]] }
        ]
      },

      /* ============================ LET'S TALK: Has he / she / it got…? ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Has it got…?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "ph-robot-big", strip: "<b>Has it got</b> a big head?", line: { text: "Has it got a big head?" } },
              { scene: "ph-robot-big", strip: "Yes, <b>it has</b>.", line: { text: "Yes, it has.", who: "kim" } },
              { scene: "ph-robot-small", strip: "<b>Has it got</b> a big head?", line: { text: "And this robot? Has it got a big head?" } },
              { scene: "ph-robot-small", strip: "No, <b>it hasn't</b>.", line: { text: "No, it hasn't.", who: "kim" } },
              { scene: "ph-boy-big", strip: "<b>Has he got</b> two big ears? · Yes, <b>he has</b>.", line: { text: "Has he got two big ears? Yes, he has." } },
              { scene: "ph-robots", strip: "Yes, it <b>has</b>. · No, it <b>hasn't</b>.", line: { text: "Has… got? Yes, it has. No, it hasn't. Now tap and read!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "ph-robot-big", q: "Has it got a big head?", a: "Yes, it has.", chunk: "Yes, it has." },
              { img: "ph-robot-small", q: "Has it got a big head?", a: "No, it hasn't.", chunk: "No, it hasn't." },
              { img: "ph-boy-big", q: "Has he got two big ears?", a: "Yes, he has.", chunk: "Yes, he has." },
              { img: "ph-an-small", q: "Has she got two big hands?", a: "No, she hasn't.", chunk: "No, she hasn't." }
            ] },

          /* P1 · Reading — Read and answer (Ex10 + HW Ex3): the green one-eyed monster, the robot, the boy, An */
          { type: "choose", id: "f-p1", skill: "R", title: "Read and answer",
            intro: "Look and read. Tap the right answer!",
            items: [
              answer("ph-greenmon", "Has it got two big eyes?", "it", false),
              answer("ph-greenmon", "Has it got a big mouth?", "it", true),
              answer("ph-greenmon", "Has it got two small feet?", "it", false),
              answer("ph-robot-big", "Has it got a small head?", "it", false),
              answer("ph-boy-big", "Has he got two big ears?", "he", true),
              answer("ph-an-small", "Has she got two small hands?", "she", true)
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Read and answer"]] }
        ]
      }
    ]
  };
})();
