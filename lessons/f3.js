/* EXPLORE Homework — Lesson pack
 * Unit F · Lesson 3 — Feelings & states (Listening & Speaking) · map: explore-unit-f/MAP-UNIT-F.md (approved 2026-11-26), F3 plan approved 2026-11-30
 * Story: the morning after the party (F2). The house is clean again, but the family is NOT okay: Ben great · Lucy happy · Tom hungry · Dad (Bill) angry ·
 *   Mum (Sue) cold · Grandpa (Nick) tired · Grandma (May) hot · Sam sad · the dog Coco thirsty.
 * Pictures: slides L3 + handout L3 + Ex7 kit → assets/f3/img/ (built 2026-11-30, 0 generated):
 *   f-<who>-<feeling> = slide cut-outs · fe-* = the 9 Ex7 sticker faces (one NEW boy: the word pictures) · room-* = the handout's 3 rooms
 *   g-* = cut-outs on the clean living room · pm-* = Feeling Detective 3 PM (Ex7 key: neutral portrait + the 3 PM sticker)
 *   d-* = the drill pictures (slides 62–76) · hw<n>-a|b|c = HW "Listen & choose" (handout p5), 8 × 3.
 * Language (sheet F3): FACE feelings (happy, great, sad, angry) vs BODY feelings (hungry, thirsty, tired, hot, cold — something helps).
 *   happy ≠ great (great = two thumbs up). S + BE + feeling (the F1 "buddy" frame: "She is Ben's sister." → "She is happy.").
 *   How are you? → the real answer, not "I'm fine, thank you". WHO (a person) vs HOW (a feeling) — one sound apart.
 * Voices: Kim = Ben (as F1). The 8 HW dialogues have their own voices: tom, sam, lucy, dad, mum, grandpa, grandma (approved 2026-11-30).
 *   ElevenLabs default voices (the key cannot read the voice library): lucy = Gigi · tom = Liam · sam = Harry · dad = George · mum = Alice ·
 *   grandpa = Jessie · grandma = Lily (chosen 2026-12-01 from the voices' published descriptions; Thanh to listen on the Voice Pipeline page).
 */
(function () {
  const F1 = (n) => "@f1/img/" + n;
  const FEEL = (w) => ({ label: w, img: "fe-" + w, adj: true, say: [" " + w] });
  const FAM = (label, img, say) => ({ label, img: F1("item-" + img), be: true, say });
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  /* Right or silly? — the picture + one sentence; a silly one swaps ONE feeling for its look-alike */
  const tf = (pic, say, ok, fix) => ({ prompt: { img: pic, say }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, after: ok ? null : fix });
  /* Look and say — the drill pictures */
  const Q = { he: "Look at him!", she: "Look at her!", they: "Look at them!", it: "Look at it!" };
  const look = (img, s, w, q) => ({ s, img, foods: [w], q: q || Q[s] });
  /* Listen and tick — a dialogue (Ben = Kim), then "How is …?"; the options are that person in 3 feelings (handout HW) */
  const tick = (n, lines, ask, right) => ({ prompt: { say: lines.concat([{ text: ask }]) }, opts: ["a", "b", "c"].map((x) => ({ img: `hw${n}-${x}` })), answer: "abc".indexOf(right) });
  const BEN = (text) => ({ text, who: "kim" });
  /* Who or How? — the same person, a WHO question (family word) or a HOW question (feeling) */
  const wh = (img, s, q, w, who) => (who ? { s, img, q, foods: [w], owner: "Ben's" } : { s, img, q, foods: [w] });

  window.LESSON = {
    id: "F3",
    unit: "Unit F · People around us",
    title: "How Are You?",
    subtitle: "Lesson 3 · Feelings & states",
    skills: ["L", "S"],
    img: "assets/f3/img/",
    aud: "assets/f3/audio/",
    finishLine: "Hooray! Now Ben's family is okay!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "room-hall",  awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "g-lucy",     awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fl-who-how", awning: "#4aa3a2" }
    ],
    focus: {
      "scene-family": { x: 2, y: 20, w: 96, h: 78 }, "scene-rooms": { x: 0, y: 4, w: 100, h: 94 },
      "g-lucy": { x: 34, y: 20, w: 32, h: 78 }, "g-nick": { x: 34, y: 10, w: 32, h: 88 }, "g-tom": { x: 34, y: 18, w: 32, h: 80 },
      "g-dog": { x: 32, y: 44, w: 36, h: 54 }, "g-grand": { x: 26, y: 10, w: 48, h: 88 }, "g-ben": { x: 34, y: 18, w: 32, h: 80 },
      "fl-ben": { x: 30, y: 10, w: 40, h: 88 }
    },
    mapDeco: [
      { img: "fe-great", x: 74, y: 4, r: 8 },
      { img: "help-fan", x: 6, y: 44, r: -8 },
      { img: "fe-cold", x: 82, y: 78, r: 8 }
    ],

    /* the 9 feelings (FACE first, then BODY) + the family words for "Who or How?" (F1 pictures, F1 speech lists) */
    words: {
      happy: FEEL("happy"), great: FEEL("great"), sad: FEEL("sad"), angry: FEEL("angry"),
      hungry: FEEL("hungry"), thirsty: FEEL("thirsty"), tired: FEEL("tired"), hot: FEEL("hot"), cold: FEEL("cold"),
      father:      FAM("father",      "dad",     [" father", " dad", " daddy"]),
      sister:      FAM("sister",      "lucy",    [" sister", " sis"]),
      grandmother: FAM("grandmother", "grandma", [" grandmother", " grandma", " grand mother", " grand ma", " granny", " gran "]),
      grandfather: FAM("grandfather", "grandpa", [" grandfather", " grandpa", " grand father", " grand pa", " granddad", " grandad"])
    },
    /* the pairs the sheet warns about: happy/great, hot/cold, hungry/thirsty, tired/angry (+ sad/happy) */
    confusable: { happy: "great", great: "happy", sad: "happy", angry: "tired", tired: "angry", hungry: "thirsty", thirsty: "hungry", hot: "cold", cold: "hot",
      father: "grandfather", grandfather: "father", sister: "grandmother", grandmother: "sister" },

    /* Mental model: Ben's house the morning after — three rooms (handout p1), three people in each */
    street: {
      scene: "scene-rooms",
      name: "Ben's house",
      carts: [
        { id: "hall",    name: "The hall",        scene: "room-hall",    foods: ["great", "happy", "sad"],     hot: { x: 1,  y: 26, w: 27, h: 66 } },
        { id: "kitchen", name: "The kitchen",     scene: "room-kitchen", foods: ["hot", "hungry", "thirsty"], hot: { x: 34, y: 24, w: 28, h: 58 } },
        { id: "living",  name: "The living room", scene: "room-living",  foods: ["tired", "cold", "angry"],    hot: { x: 68, y: 26, w: 31, h: 68 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: 9 feelings, FACE and BODY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "What's wrong?", skipLabel: "Go to Ben's house ▶",
            cues: [
              { scene: "scene-mess", line: { text: "Oh no! The party was fun, but look at my house!", who: "kim" } },
              { scene: "scene-room", line: { text: "Let's clean up! Good. The house is okay now." } },
              { scene: "scene-family", line: { text: "But my family is NOT okay! What's wrong?", who: "kim" } },
              { scene: "room-hall", clear: true, food: "great", wordFirst: true, line: { text: "Look at Ben. Two thumbs up! He is great!" } },
              { scene: "room-hall", food: "happy", wordFirst: true, line: { text: "Lucy has her teddy bear. She is happy." } },
              { scene: "room-hall", food: "sad", wordFirst: true, line: { text: "Sam is going home. He is sad." } },
              { scene: "room-kitchen", clear: true, food: "hot", wordFirst: true, line: { text: "Grandma is cooking. Phew! She is hot." } },
              { scene: "room-kitchen", food: "hungry", wordFirst: true, line: { text: "Tom wants pancakes. He is hungry." } },
              { scene: "g-dog", clear: true, food: "thirsty", wordFirst: true, line: { text: "Coco's bowl is empty. It is thirsty." } },
              { scene: "room-living", clear: true, food: "tired", wordFirst: true, line: { text: "Grandpa is yawning. He is tired." } },
              { scene: "room-living", food: "cold", wordFirst: true, line: { text: "Brrr! Mum is under a blanket. She is cold." } },
              { scene: "room-living", food: "angry", wordFirst: true, line: { text: "Look at Dad's slipper! Grrr! He is angry." } },
              { scene: "scene-rooms", clear: true, strip: "FACE: happy · great · sad · angry", line: { text: "Happy, great, sad, angry. We see them on the face!" } },
              { scene: "help-food", food: "hungry", line: { text: "Hungry? Some food!" } },
              { scene: "help-water", food: "thirsty", line: { text: "Thirsty? Some water!" } },
              { scene: "help-pillow", food: "tired", line: { text: "Tired? A pillow!" } },
              { scene: "help-fan", food: "hot", line: { text: "Hot? A fan!" } },
              { scene: "help-blanket", food: "cold", line: { text: "Cold? A blanket! These are body feelings. Something can help!" } },
              { scene: "scene-rooms", clear: true, line: { text: "Now tap the rooms. Tap the cards and listen!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Ben's house", instruction: "Tap a room. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — Pop the bubble: the look-alike pair is always there (happy / great, hot / cold, hungry / thirsty, tired / angry) */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop the bubble", instruction: "Listen. Pop the right bubble!",
            intro: "Let's play! Listen to the feeling. Then pop the right bubble!",
            targets: ["happy", "great", "sad", "angry", "hungry", "thirsty", "tired", "hot", "cold"], options: 3,
            pool: ["happy", "great", "sad", "angry", "hungry", "thirsty", "tired", "hot", "cold"] },

          /* P2 · Speaking — Say it: the face → the feeling word */
          { type: "say", id: "v-p2", skill: "S", title: "Say it!", instruction: "Look at the face. Say the feeling!",
            intro: "Now it's your turn to talk! Look at the face. How is he? Say the feeling. I'm listening!",
            ask: "How is he? Say it!", doneLine: "Well done! You know the feelings!",
            items: ["hungry", "tired", "great", "cold", "angry", "thirsty"] },

          { type: "recap", id: "v-recap", title: "Your feelings", heading: "Face feelings · Body feelings",
            words: ["happy", "great", "sad", "angry", "hungry", "thirsty", "tired", "hot", "cold"] }
        ]
      },

      /* ============================ GRAMMAR: he / she / it / they / I + BE + feeling ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "She is happy", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "g-lucy", strip: "<b>She is</b> Ben's sister.", line: { text: "This is Lucy. She is Ben's sister." } },
              { scene: "g-lucy", strip: "<b>She is</b> happy.", line: { text: "She is happy! The same start: she is. A new end: happy." } },
              { scene: "g-nick", strip: "<b>He is</b> tired.", line: { text: "This is Grandpa. He is tired." } },
              { scene: "g-tom", strip: "<b>He is</b> hungry.", line: { text: "This is Tom. He is hungry." } },
              { scene: "g-grand", strip: "<b>They are</b> hot.", line: { text: "Grandpa and Grandma. They are hot." } },
              { scene: "g-dog", strip: "<b>It is</b> thirsty.", line: { text: "This is Coco. It is thirsty." } },
              { scene: "g-ben", bubble: { text: "I'm great!", x: 56, y: 12 }, strip: "<b>I am</b> great.", line: { text: "I'm great!", who: "kim" } },
              { scene: "g-nick", strip: "He … tired.", line: { text: "He… tired. Hmm! Something is missing!" } },
              { scene: "g-nick", strip: "He <b class='m'>is</b> tired.", line: { text: "He is tired! Don't forget the buddy: is." } },
              { scene: "scene-family", strip: "he · she · it <b>is</b> &nbsp;·&nbsp; they <b>are</b> &nbsp;·&nbsp; I <b>am</b> + feeling",
                line: { text: "He is, she is, it is. They are. I am. Then the feeling! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "She is", img: "g-lucy", full: "She is happy.", short: "She's happy." },
              { chunk: "He is", img: "g-nick", full: "He is tired.", short: "He's tired." },
              { chunk: "He is", img: "g-tom", full: "He is hungry.", short: "He's hungry." },
              { chunk: "They are", img: "g-grand", full: "They are hot.", short: "They're hot." },
              { chunk: "It is", img: "g-dog", full: "It is thirsty.", short: "It is thirsty." },
              { chunk: "I am", img: "g-ben", full: "I am great.", short: "I'm great.", who: "kim" }
            ] },

          /* P1 · Listening — Right or silly? Feeling Detective, 3 PM: everyone feels something NEW (not the morning feelings) */
          { type: "choose", id: "g-p1", skill: "L", title: "Right or silly?", instruction: "Listen. Right or silly? Tap the tick or the cross!",
            intro: "It's 3 PM at Ben's house. The feelings are new! Look and listen. Right or silly? Tap the tick or the cross!",
            items: [
              tf("pm-lucy", "Look at Lucy. She is thirsty.", true),
              tf("pm-nick", "Look at Nick. He is happy.", false, "No! He is great."),
              tf("pm-tomsam", "Look at Tom and Sam. They are angry.", true),
              tf("pm-coco", "Look at Coco. It is hot.", false, "No! It is cold."),
              tf("pm-sue", "Look at Sue. She is happy.", true),
              tf("pm-ben", "Look at Ben. He is happy.", false, "No! He is sad."),
              tf("pm-may", "Look at May. She is angry.", false, "No! She is tired."),
              tf("pm-bill", "Look at Bill. He is hot.", true)
            ] },

          /* P2 · Speaking — Look and say: pronoun + BE + feeling ("He's tired." counts; "He tired." → the buddy hint) */
          { type: "answer", id: "g-p2", skill: "S", title: "Look and say",
            intro: "Look at the picture. Say a full sentence: He is tired! They are hot!",
            beLine: "Don't forget the buddy! He is… She is… They are…", foodLine: "Look again! How do they feel?",
            items: [
              look("d-grand-happy", "they", "happy"), look("d-ben-sad", "he", "sad"), look("d-kids-hungry", "they", "hungry"),
              look("d-may-angry", "she", "angry"), look("d-sam-thirsty", "he", "thirsty", "Look at Sam!"), look("d-grand-hot", "they", "hot"),
              look("d-lucy-tired", "she", "tired"), look("d-dog-cold", "it", "cold")
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Right or silly?"], ["g-p2", "🗣️ Look and say"]] }
        ]
      },

      /* ============================ LET'S TALK: How are you? How is he / she? How are they? — and WHO vs HOW ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "How are you?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "g-nick", strip: "<span class='q'>How are you?</span>", line: { text: "Grandpa, how are you?", who: "kim" } },
              { scene: "g-nick", line: { text: "I'm fine, thank you.", who: "grandpa" } },
              { scene: "g-nick", line: { text: "Fine? Look at Grandpa. He is yawning!" } },
              { scene: "g-nick", strip: "<span class='q'>How are you?</span><br><b>I'm</b> tired.", line: { text: "Okay, okay… I'm tired!", who: "grandpa" } },
              { scene: "g-nick", line: { text: "Yes! Say how you really are." } },
              { scene: "g-lucy", strip: "<span class='q'>How is she?</span><br><b>She's</b> happy.", line: { text: "How is Lucy? She's happy!" } },
              { scene: "g-grand", strip: "<span class='q'>How are they?</span><br><b>They're</b> hot.", line: { text: "How are Grandpa and Grandma? They're hot!" } },
              { scene: "fl-who-how", strip: "<span class='q'>WHO is he?</span> → He's Ben's brother.", line: { text: "Who is he? He's Ben's brother." } },
              { scene: "fl-who-how", strip: "<span class='q'>HOW is he?</span> → He's thirsty.", line: { text: "How is he? He's thirsty!" } },
              { scene: "scene-family", strip: "<span class='q'>WHO?</span> → a person &nbsp;·&nbsp; <span class='q'>HOW?</span> → a feeling",
                line: { text: "Who? A person. How? A feeling. Listen carefully! Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "g-nick", q: "How is he?", a: "He is tired.", chunk: "He is" },
              { img: "g-lucy", q: "How is she?", a: "She is happy.", chunk: "She is" },
              { img: "g-grand", q: "How are they?", a: "They are hot.", chunk: "They are" },
              { img: "fl-ben", q: "How are you?", a: "I'm great!", chunk: "I'm" }
            ] },

          /* P1 · Listening — Listen and tick (HW "Listen & choose", handout p5): each dialogue says a WRONG feeling first;
           * item 7 is the double trap (Lucy happy, Ben GREAT — the question is about Lucy) */
          { type: "choose", id: "f-p1", skill: "L", title: "Listen and tick", instruction: "Listen. How is he or she? Tap the right picture!",
            intro: "Listen to Ben and his family. Then listen to the question. Tap the right picture!",
            items: [
              tick(6, [BEN("Good morning, Tom! Are you thirsty?"), { text: "Thirsty? No! Ohhh, my tummy! I'm hungry!", who: "tom" }, BEN("Let's have pancakes!")], "How is Tom?", "b"),
              tick(1, [BEN("Dad, are you hungry?"), { text: "Hungry? No! Grrr! Look at my slipper! I'm angry!", who: "dad" }, BEN("Oh no! Sorry, Dad!")], "How is Dad?", "a"),
              tick(2, [BEN("Grandpa, are you sad?"), { text: "Sad? No, Ben. Hmm… I'm tired. So tired!", who: "grandpa" }, BEN("Okay, Grandpa. Sleep well!")], "How is Grandpa?", "a"),
              tick(3, [BEN("Mum, are you hot?"), { text: "Hot? No, Ben. Brrr! I'm cold! Where is my blanket?", who: "mum" }, BEN("Here you are, Mum!")], "How is Mum?", "a"),
              tick(4, [BEN("Grandma, are you cold?"), { text: "Cold? No! The kitchen is very hot. Phew! I'm hot!", who: "grandma" }, BEN("Here, Grandma. A fan!")], "How is Grandma?", "a"),
              tick(5, [BEN("Sam, are you hungry?"), { text: "No, Ben. Water, please! I'm thirsty!", who: "sam" }, BEN("Here you are. A glass of water!")], "How is Sam?", "c"),
              tick(7, [BEN("Lucy! Your teddy bear! How are you?"), { text: "I'm happy! And you, Ben?", who: "lucy" }, BEN("Me? I'm great!")], "How is Lucy?", "a"),
              tick(8, [BEN("Tom, are you tired?"), { text: "No… The party is over. I'm sad.", who: "tom" }, BEN("Oh, Tom! Here, a big hug!")], "How is Tom?", "a")
            ] },

          /* P2 · Speaking — Who or How? (Race home): the same people, Kim mixes WHO and HOW → the answer must change */
          { type: "answer", id: "f-p2", skill: "S", title: "Who or How?", board: true, home: "🏠",
            intro: "Listen to Kim. Who or how? Answer with a full sentence. Race home!",
            beLine: "A full sentence, please! He is… She is…", foodLine: "Listen again: who or how?",
            items: [
              wh("f-nick-tired", "he", "Who is he?", "grandfather", true), wh("f-nick-tired", "he", "How is he?", "tired"),
              wh("f-may-hot", "she", "How is she?", "hot"), wh("f-may-hot", "she", "Who is she?", "grandmother", true),
              wh("f-lucy-happy", "she", "Who is she?", "sister", true), wh("f-tom-hungry", "he", "How is he?", "hungry"),
              wh("f-sue-cold", "she", "How is she?", "cold"), wh("f-bill-angry", "he", "Who is he?", "father", true)
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Listen and tick"], ["f-p2", "🏠 Who or How?"]] }
        ]
      }
    ]
  };
})();
