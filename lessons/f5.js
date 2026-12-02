/* EXPLORE Homework — Lesson pack
 * Unit F · Lesson 5 — Unit revision (L-S-R-W) · map: explore-unit-f/MAP-UNIT-F.md (approved 2026-11-26), F5 plan approved 2026-12-01
 * Mental model: WHO → RELATIONSHIP → HOW → CHECK. Kim = Ben (as F1–F4). Recycles F1 (family), F3 (feelings), F4 (people, one → more) pictures
 *   via @f1 / @f3 / @f4; new from the L5 slides + handout + Ex7 cards → assets/f5/img/ (built 2026-12-01, 0 generated):
 *   scene-f5 = Ben's family (slide 1) · h-* = Ex2 Hashtag pictures (right) + wrong pictures that share ONE tag (slide cut-outs on the s003 / s010 garden)
 *   g-* = Grammar revision slides 23–29 (I/my … they/their) · t-* = Look and tell: a strip above the picture, ✓ word = say it, crossed word = say the negative
 *   tray-* = the Three boxes trays (Ex7 tree · F4 people · F3 stickers) · c-1…c-7 = Ex3 "Ring the bell" (slides 33–45) · fl-* / m-* = FL slides + Ex6 · b-* = the 12 Ex7 card pictures (the printed question cut off; Kim asks it).
 * Language (sheet F5): subject pronouns + possessive adjectives in the same situation (he → his …) · BE + feeling, positive and negative
 *   · NEW: Is he / she …? → Yes, he is. / No, she isn't. · Are they …? → Yes, they are. / No, they aren't. ("Yes, he's" / "Yes, they is" not accepted).
 * Changes to the handout (approved with the plan): HW Ex2 + one item ("This is Tom. This is ___ father."), answer positions shuffled (6/7 were B);
 *   the board game asks Is / Are on the How pictures (the Ex7 deck has no Is / Are cards); Ex8 (one-word answers) is not used.
 */
(function () {
  const F1 = (n) => "@f1/img/" + n, F3 = (n) => "@f3/img/" + n, F4 = (n) => "@f4/img/" + n;
  /* the three groups of Three boxes: FAMILY (F1 pictures) · PEOPLE (F4 pictures) · FEELINGS (F3 sticker faces) */
  const FAM = (label, img, say) => ({ label, img: F1("item-" + img), group: "family", be: true, say });
  const PPL = (label) => ({ label, img: F4("p-" + label), group: "people" });
  const FEEL = (label) => ({ label, img: F3("fe-" + label), group: "feelings", adj: true, say: [" " + label] });
  const T = (label) => ({ label });
  /* Hashtag the picture (Ex2): hear two tags → the picture with BOTH; each wrong picture has only one of them */
  const hash = (who, feel, right, a, b) => ({ say: `Hashtag ${who}! Hashtag ${feel}!`, opts: [right, a, b], answer: 0 });
  /* Circle the word (HW Ex2): two words — the WHO word (I, he, they…) or the WHOSE word (my, his, their…) */
  const circle = (text, right, wrong) => {
    const full = text.replace("___", right);
    return { prompt: { text, say: full }, opts: [{ text: right }, { text: wrong }], answer: 0, fix: full };
  };
  /* Look and tell (Ex5): ✓ word → "He is tired." · crossed word → "He isn't happy." (step.polarity checks which) */
  const Q = { he: "Look at him!", she: "Look at her!", they: "Look at them!" };
  const NEG = { he: "He isn't", she: "She isn't", they: "They aren't" };
  const tell = (img, s, w, neg) => (neg ? { s, img, foods: [w], q: Q[s], neg: true, model: `${NEG[s]} ${w}.` } : { s, img, foods: [w], q: Q[s] });
  /* Read and match (HW Ex1 questions + Ex6 recipe): right · right English but wrong for the picture (or the question) · a wrong form */
  const ask = (pic, q, right, wrong1, wrong2) => ({ prompt: { img: pic, text: q, say: [q, { text: right, who: "kim" }] },
    opts: [{ text: right }, { text: wrong1 }, { text: wrong2 }], answer: 0 });
  /* Family board game (Ex7 cards): Who → "She is Ben's mother." · How → "He is angry." · Is / Are → the short answer */
  const who = (img, s, q, w) => ({ s, img, q, foods: [w], owner: "Ben's" });
  const how = (img, s, q, w) => ({ s, img, q, foods: [w] });
  const yn = (img, s, q, short) => ({ s, img, q, short });

  window.LESSON = {
    id: "F5",
    unit: "Unit F · People around us",
    title: "Who? How? Is…?",
    subtitle: "Lesson 5 · Unit revision",
    skills: ["L", "S", "R", "W"],
    img: "assets/f5/img/",
    aud: "assets/f5/audio/",
    finishLine: "Hooray! You know all about Ben's family!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "h-babies-tired", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "g-she",          awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fl-dad-happy",   awning: "#4aa3a2" }
    ],
    focus: {
      "scene-f5": { x: 30, y: 8, w: 70, h: 90 },
      [F1("scene-family")]: { x: 2, y: 8, w: 96, h: 90 }, [F3("scene-rooms")]: { x: 0, y: 4, w: 100, h: 94 },
      "g-i": { x: 0, y: 0, w: 56, h: 100 }, "g-you": { x: 0, y: 0, w: 56, h: 100 }, "g-he": { x: 4, y: 0, w: 52, h: 100 }, "g-she": { x: 6, y: 0, w: 48, h: 100 },
      "g-it": { x: 0, y: 30, w: 56, h: 70 }, "g-we": { x: 0, y: 0, w: 60, h: 100 }, "g-they": { x: 0, y: 0, w: 56, h: 100 }
    },
    mapDeco: [
      { img: F3("fe-happy"), x: 74, y: 4, r: 8 },
      { img: F1("item-mum"), x: 6, y: 44, r: -8 },
      { img: F4("p-babies"), x: 82, y: 78, r: 8 }
    ],

    words: {
      /* FAMILY (F1) — say: what the speaking check accepts (mother = mum …) */
      mother:  FAM("mother",  "mum",     [" mother", " mum", " mom", " mummy", " mommy"]),
      father:  FAM("father",  "dad",     [" father", " dad", " daddy"]),
      sister:  FAM("sister",  "lucy",    [" sister", " sis"]),
      brother: FAM("brother", "tom",     [" brother", " bro "]),
      cousin:  FAM("cousin",  "sam",     [" cousin"]),
      grandma: FAM("grandma", "grandma", [" grandma", " grandmother", " granny"]),
      grandpa: FAM("grandpa", "grandpa", [" grandpa", " grandfather", " granddad", " grandad"]),
      /* PEOPLE (F2 + F4) */
      man: PPL("man"), woman: PPL("woman"), men: PPL("men"), women: PPL("women"), children: PPL("children"),
      babies: PPL("babies"), baby: PPL("baby"), people: PPL("people"),
      /* FEELINGS (F3) */
      happy: FEEL("happy"), great: FEEL("great"), sad: FEEL("sad"), angry: FEEL("angry"),
      hungry: FEEL("hungry"), thirsty: FEEL("thirsty"), tired: FEEL("tired"), hot: FEEL("hot"), cold: FEEL("cold"),
      /* the Three boxes tray icons (phrase: never said on their own) */
      "tray-family": { label: "family", img: "tray-family", phrase: true }, "tray-people": { label: "people", img: "tray-people", phrase: true },
      "tray-feelings": { label: "feelings", img: "tray-feelings", phrase: true },
      /* Complete the sentences — the gap words (-c = capital letter at the start of a sentence) */
      "i-c": T("I"), "my-c": T("My"), my: T("my"), "he-c": T("He"), "his-c": T("His"), his: T("his"), he: T("he"),
      "she-c": T("She"), "her-c": T("Her"), her: T("her"), she: T("she"), "it-c": T("It"), "its-c": T("Its"), its: T("its"), it: T("it"),
      "we-c": T("We"), "our-c": T("Our"), our: T("our"), we: T("we"), "they-c": T("They"), "their-c": T("Their"), their: T("their"), they: T("they")
    },
    confusable: { mother: "woman", woman: "mother", father: "man", man: "father", grandma: "woman", grandpa: "man",
      men: "man", women: "woman", babies: "baby", happy: "great", hungry: "angry", angry: "hungry", hot: "cold", cold: "hot", tired: "angry", thirsty: "hungry" },

    /* Mental model: Ben's family album — three pages of words: FAMILY · PEOPLE · FEELINGS */
    street: {
      scene: "scene-f5",
      name: "Ben's album",
      carts: [
        { id: "people",   name: "People",   scene: F4("scene-park"),   foods: ["woman", "men", "children", "babies"], hot: { x: 34, y: 20, w: 22, h: 76 } },
        { id: "feelings", name: "Feelings", scene: F3("scene-rooms"),  foods: ["happy", "sad", "tired", "hungry"],    hot: { x: 50, y: 64, w: 46, h: 34 } },
        { id: "family",   name: "Family",   scene: F1("scene-family"), foods: ["mother", "father", "sister", "brother"], hot: { x: 66, y: 14, w: 33, h: 50 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: FAMILY · PEOPLE · FEELINGS ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Three kinds of words", skipLabel: "Go to Ben's album ▶",
            cues: [
              { scene: "scene-f5", line: { text: "Hi! It's me, Ben! Let's look at all our words again!", who: "kim" } },
              { scene: "scene-f5", strip: "FAMILY · PEOPLE · FEELINGS", line: { text: "Three kinds of words: family, people and feelings." } },
              { scene: F1("scene-family"), clear: true, food: "mother", wordFirst: true, line: { text: "Family words. Mother: Ben's mum." } },
              { scene: F1("scene-family"), food: "father", wordFirst: true, line: { text: "Father: Ben's dad." } },
              { scene: F1("scene-family"), food: "sister", wordFirst: true, line: { text: "Sister." } },
              { scene: F1("scene-family"), food: "brother", wordFirst: true, line: { text: "Brother." } },
              { scene: F4("scene-park"), clear: true, food: "woman", wordFirst: true, line: { text: "People words. A woman. Mother is a family word, woman is a people word!" } },
              { scene: F4("scene-park"), food: "men", wordFirst: true, line: { text: "Men. More than one man." } },
              { scene: F4("scene-park"), food: "children", wordFirst: true, line: { text: "Children." } },
              { scene: F4("scene-park"), food: "babies", wordFirst: true, line: { text: "Babies." } },
              { scene: F3("scene-rooms"), clear: true, food: "happy", wordFirst: true, line: { text: "Feeling words. Happy." } },
              { scene: F3("scene-rooms"), food: "sad", wordFirst: true, line: { text: "Sad." } },
              { scene: F3("scene-rooms"), food: "tired", wordFirst: true, line: { text: "Tired." } },
              { scene: F3("scene-rooms"), food: "hungry", wordFirst: true, line: { text: "Hungry." } },
              { scene: "scene-f5", clear: true, line: { text: "Now tap the album. Tap the words and listen!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Ben's album", instruction: "Tap the picture. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — Hashtag the picture (Ex2): two tags → the picture with both; the wrong ones keep the people OR the feeling */
          { type: "pick", id: "v-p1", skill: "L", title: "Hashtag the picture", instruction: "Listen to the two hashtags. Tap the right picture!",
            intro: "Let's hashtag the photos! Listen to two hashtags: who and how. Tap the picture with both!",
            items: [
              hash("girls", "happy", "h-girls-happy", "h-girl-happy", "h-babies-happy"),
              hash("man", "sad", "h-man-sad", "h-man-angry", "h-boy-sad"),
              hash("women", "cold", "h-women-cold", "h-women-tired", "h-woman-cold"),
              hash("boy", "angry", "h-boy-angry", "h-boy-sad2", F3("d-may-angry")),
              hash("woman", "thirsty", "h-woman-thirsty", "h-woman-happy", "h-boy-thirsty"),
              hash("babies", "tired", "h-babies-tired", F4("q-babies"), "h-men-tired"),
              hash("men", "hot", "h-men-hot", F4("n-men-happy"), "h-woman-hot"),
              hash("girl", "hungry", "h-girl-hungry", "h-girl-cold", "h-boy-hungry")
            ] },

          /* P2 · Reading — Three boxes: picture + word → FAMILY / PEOPLE / FEELINGS. The word decides: mother → FAMILY, woman → PEOPLE */
          { type: "sort", id: "v-p2", skill: "R", title: "Three boxes", showWords: true,
            intro: "Read the word. Is it a family word, a people word or a feeling? Tap the right box!",
            trays: [{ id: "family", label: "FAMILY", start: "tray-family", say: "Family: mother, sister, cousin, grandpa." },
                    { id: "people", label: "PEOPLE", start: "tray-people", say: "People: woman, man, children, babies." },
                    { id: "feelings", label: "FEELINGS", start: "tray-feelings", say: "Feelings: thirsty, cold, angry, great." }],
            items: ["mother", "woman", "grandpa", "man", "sister", "children", "cousin", "babies", "thirsty", "cold", "angry", "great"],
            after: ["Mother is a woman, but mother is a family word!"], doneLine: "Well done!" },

          /* P3 · Writing — Write it (HW mixed-up letters): the plurals and the long words */
          { type: "spell", id: "v-p3", skill: "W", title: "Write it",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [{ word: "women", gaps: "all" }, { word: "children", gaps: "all" }, { word: "people", gaps: "all" },
              { word: "babies", gaps: "all" }, { word: "grandma", gaps: "all" }, { word: "thirsty", gaps: "all" }] },

          { type: "recap", id: "v-recap", title: "Your words", heading: "Family · People · Feelings",
            words: ["mother", "father", "sister", "brother", "grandma", "grandpa", "woman", "men", "women", "children", "babies", "people",
              "happy", "sad", "tired", "hungry"],   /* 16 (as F4): 23 tiles overflow on a phone held sideways */
            scores: [["v-p1", "👂 Hashtag the picture"], ["v-p2", "🧺 Three boxes"], ["v-p3", "🔤 Write it"]] }
        ]
      },

      /* ============================ GRAMMAR: I → my … they → their · is / isn't, are / aren't ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "He and his", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "g-i", strip: "<b>I</b> am Ben. This is <b>my</b> mum.", line: { text: "I am Ben. This is my mum.", who: "kim" } },
              { scene: "g-you", strip: "<b>You</b> are Ben. This is <b>your</b> mum.", line: { text: "You are Ben. This is your mum!", who: "lucy" } },
              { scene: "g-he", strip: "<b>He</b> is Ben. This is <b>his</b> mum.", line: { text: "He is Ben. This is his mum." } },
              { scene: "g-she", strip: "<b>She</b> is Lucy. This is <b>her</b> teddy bear.", line: { text: "She is Lucy. This is her teddy bear." } },
              { scene: "g-it", strip: "<b>It</b> is a dog. This is <b>its</b> ball.", line: { text: "It is a dog. This is its ball." } },
              { scene: "g-we", strip: "<b>We</b> are happy. This is <b>our</b> mum.", line: { text: "We are happy. This is our mum!", who: "kim" } },
              { scene: "g-they", strip: "<b>They</b> are Ben and Lucy. This is <b>their</b> dad.", line: { text: "They are Ben and Lucy. This is their dad." } },
              { scene: "g-they", strip: "I → <b>my</b> · you → <b>your</b> · he → <b>his</b> · she → <b>her</b> · it → <b>its</b> · we → <b>our</b> · they → <b>their</b>",
                line: { text: "I, my. You, your. He, his. She, her. It, its. We, our. They, their." } },
              { scene: "t-boy-tired", strip: "✓ tired → He <b>is</b> tired.", line: { text: "Look! A tick. He is tired." } },
              { scene: "t-boy-angry", strip: "<s>happy</s> → He <b class='m'>isn't</b> happy.", line: { text: "Look! Happy is crossed out. He is angry. He isn't happy." } },
              { scene: "t-men-hot", strip: "<s>cold</s> → They <b class='m'>aren't</b> cold.", line: { text: "Cold is crossed out. They are hot. They aren't cold." } },
              { scene: "t-men-hot", strip: "✓ → <b>is</b> / <b>are</b> &nbsp;·&nbsp; <s>word</s> → <b>isn't</b> / <b>aren't</b>",
                line: { text: "A tick: is or are. A red line: isn't or aren't! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "his mum", img: "g-he", full: "He is Ben. This is his mum.", short: "He is Ben. This is his mum." },
              { chunk: "her teddy bear", img: "g-she", full: "She is Lucy. This is her teddy bear.", short: "She is Lucy. This is her teddy bear." },
              { chunk: "their dad", img: "g-they", full: "They are Ben and Lucy. This is their dad.", short: "They are Ben and Lucy. This is their dad." },
              { chunk: "isn't", img: "t-boy-angry", full: "He is not happy.", short: "He isn't happy." },
              { chunk: "aren't", img: "t-men-hot", full: "They are not cold.", short: "They aren't cold." }
            ] },

          /* P1 · Reading — Circle the word (HW Ex2 + 1): the WHO word or the WHOSE word */
          { type: "choose", id: "g-p1", skill: "R", title: "Circle the word",
            intro: "Read the sentence. Which word fits? Tap it!",
            items: [
              circle("___ am happy.", "I", "My"), circle("This is Lucy. This is ___ mother.", "her", "she"),
              circle("___ is tired.", "He", "His"), circle("This is ___ teddy bear.", "your", "you"),
              circle("___ is cold.", "It", "Its"), circle("This is ___ home.", "our", "we"),
              circle("___ are happy.", "They", "Their"), circle("This is Tom. This is ___ father.", "his", "he")
            ] },

          /* P2 · Speaking — Look and tell (Ex5): ✓ word → "She is cold." · crossed word → "He isn't happy." (polarity: the engine checks which) */
          { type: "answer", id: "g-p2", skill: "S", title: "Look and tell", polarity: true,
            intro: "Look at the word on top. A tick? Say: He is tired! A red line? Say: He isn't happy!",
            beLine: "A full sentence, please! He is… They aren't…", foodLine: "Look at the word on top again!",
            negLine: "Look! The word is crossed out. Say isn't or aren't!", posLine: "Look! A tick! Say is or are!",
            items: [
              tell("t-boy-tired", "he", "tired"), tell("t-boy-angry", "he", "happy", true), tell("t-girl-cold", "she", "cold"),
              tell("t-woman-hot", "she", "cold", true), tell("t-babies-happy", "they", "happy"), tell("t-men-hot", "they", "cold", true),
              tell("t-men-tired", "they", "tired"), tell("t-man-cold", "he", "hot", true)
            ] },

          /* P3 · Writing — Complete the sentences (Ex3 Ring the bell): the WHO word, then the WHOSE word */
          { type: "gaptext", id: "g-p3", skill: "W", title: "Complete the sentences", heading: "Complete the sentences", wordsOnly: true, showPic: true,
            intro: "Look at the picture. Tap the word that fits the gap!",
            pages: [
              { img: "c-1", text: "{i-c|my-c,he-c} am Ben. This is {my|i-c,his} father.", line: "I am Ben. This is my father." },
              { img: "c-2", text: "{she-c|her-c,he-c} is Lucy. This is {her|she,his} teddy bear.", line: "She is Lucy. This is her teddy bear." },
              { img: "c-3", text: "This is Tom. {he-c|his-c,she-c} is happy. This is {his|he,her} mother.", line: "This is Tom. He is happy. This is his mother." },
              { img: "c-4", text: "This is Lucy. And this is {her|she,his} father.", line: "This is Lucy. And this is her father." },
              { img: "c-5", text: "{it-c|its-c} is a dog. This is {its|it} ball.", line: "It is a dog. This is its ball." },
              { img: "c-6", text: "{we-c|our-c} are happy. This is {our|we} sister.", line: "We are happy. This is our sister." },
              { img: "c-7", text: "{they-c|their-c} are happy. This is {their|they} grandpa.", line: "They are happy. This is their grandpa." }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Circle the word"], ["g-p2", "🗣️ Look and tell"], ["g-p3", "✏️ Complete the sentences"]] }
        ]
      },

      /* ============================ LET'S TALK: Who? How? — NEW: Is he …? Are they …? + short answers ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Is he sad?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "fl-dad-happy", strip: "<span class='q'>Who is he?</span><br>He is Ben's father.", line: { text: "Who is he? He is Ben's father." } },
              { scene: "fl-dad-happy", strip: "<span class='q'>How is he?</span><br>He is happy.", line: { text: "How is he? He is happy." } },
              { scene: "fl-dad-happy", strip: "<span class='q'>Is he sad?</span><br>No, he <b class='m'>isn't</b>.", line: { text: "Is he sad? No, he isn't! He is happy." } },
              { scene: "fl-ben-happy", strip: "<span class='q'>Is he happy?</span><br>Yes, he <b>is</b>.", line: { text: "Look at Ben. Is he happy? Yes, he is!" } },
              { scene: "m-girl-cold", strip: "<span class='q'>Is she hot?</span><br>No, she <b class='m'>isn't</b>.", line: { text: "Look at the girl. Is she hot? No, she isn't. She is cold." } },
              { scene: "fl-dadgrandpa-tired", strip: "<span class='q'>Are they tired?</span><br>Yes, they <b>are</b>.", line: { text: "Dad and Grandpa. Are they tired? Yes, they are!" } },
              { scene: "b-babies-tired", strip: "<span class='q'>Are they happy?</span><br>No, they <b class='m'>aren't</b>.", line: { text: "Are they happy? No, they aren't. They are tired." } },
              { scene: "fl-dad-happy", strip: "Yes, he <b>is</b>. · No, he <b>isn't</b>. &nbsp;·&nbsp; Yes, they <b>are</b>. · No, they <b>aren't</b>.",
                line: { text: "Yes, he is. No, he isn't. Yes, they are. No, they aren't. Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "fl-dad-happy", q: "Who is he?", a: "He is Ben's father.", chunk: "He is" },
              { img: "fl-dad-happy", q: "Is he sad?", a: "No, he isn't.", chunk: "isn't" },
              { img: "fl-dadgrandpa-tired", q: "Are they tired?", a: "Yes, they are.", chunk: "they are" },
              { img: "b-babies-tired", q: "Are they happy?", a: "No, they aren't.", chunk: "aren't" }
            ] },

          /* P1 · Reading — Read and match (HW Ex1 questions, Ex6 answers): right · wrong for the picture / the question · a wrong form */
          { type: "choose", id: "f-p1", skill: "R", title: "Read and match", layout: "stack",
            intro: "Look at the picture. Read the question. Tap the right answer!",
            items: [
              ask("b-tom", "Who is the boy?", "He is Ben's brother.", "He is tired.", "She is Ben's brother."),
              ask("fl-dadgrandpa-tired", "Who are the men?", "They are Ben's father and grandpa.", "They are tired.", "He is Ben's father and grandpa."),
              ask("b-girl-hungry", "How is she?", "She is hungry.", "She is thirsty.", "Her is hungry."),
              ask("b-babies-tired", "How are they?", "They are tired.", "They are happy.", "They is tired."),
              ask("h-boy-sad", "Is he sad?", "Yes, he is.", "No, he isn't.", "Yes, he are."),
              ask("m-girl-cold", "Is the girl hot?", "No, she isn't.", "Yes, she is.", "No, he isn't."),
              ask("h-women-tired", "Are they tired?", "Yes, they are.", "No, they aren't.", "Yes, they is."),
              ask("h-babies-happy", "Are they sad?", "No, they aren't.", "Yes, they are.", "No, they are.")
            ] },

          /* P2 · Speaking — Family board game (Ex7 cards): Who → a full sentence · How → a full sentence · Is / Are → Yes, he is. / No, they aren't. */
          { type: "answer", id: "f-p2", skill: "S", title: "Family board game", board: true, home: "🏠",
            intro: "Let's play the family board game! Listen to Kim's question and answer it. Race home!",
            beLine: "A full sentence, please! She is… They are…", foodLine: "Look at the picture again. Who or how?",
            items: [
              who("b-mum", "she", "Who is she?", "mother"), who("b-tom", "he", "Who is he?", "brother"), who("b-lucy", "she", "Who is she?", "sister"),
              how("b-woman-thirsty", "she", "How is she?", "thirsty"), how("b-boy-angry", "he", "How is he?", "angry"), how("b-men-hot", "they", "How are they?", "hot"),
              yn("b-girl-hungry", "she", "Is she hungry?", "Yes, she is."), yn("b-boy-tired", "he", "Is he happy?", "No, he isn't."),
              yn("b-babies-tired", "they", "Are they tired?", "Yes, they are."), yn("b-girls-happy", "they", "Are they sad?", "No, they aren't."),
              yn("b-boy-happy", "he", "Is he happy?", "Yes, he is."), yn("b-boys-sad", "they", "Are they happy?", "No, they aren't.")
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Read and match"], ["f-p2", "🏠 Family board game"]] }
        ]
      }
    ]
  };
})();
