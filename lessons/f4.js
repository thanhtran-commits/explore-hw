/* EXPLORE Homework — Lesson pack
 * Unit F · Lesson 4 — Feelings & states (Reading & Writing) · map: explore-unit-f/MAP-UNIT-F.md (approved 2026-11-26), F4 plan approved 2026-12-01
 * Skills R, W only (decision #34). The word / sentence is read aloud only AFTER the answer (decision #36).
 * Pictures: the feelings are F3's (@f3/img/fe-* = Ex7 sticker faces, hw<n>-a|b|c = one person in 3 feelings, room-* / scene-rooms);
 *   new from the L4 slides + handout → assets/f4/img/ (built 2026-12-01, 0 generated):
 *   p-* = one → more than one (slides 53–96) · q-* = NEW pictures for "One or more?" · g-* = the boy / boys on the park (slides 99–104)
 *   x-* = a picture + the WRONG feeling crossed out in a strip above it (Ex8) · n-* = the same pictures plain
 *   hw-* = HW Ex11 (handout p10) · cmp-1 / cmp-2 = HW Ex12 "Compare the pictures" (handout p11).
 * Language (sheet F4): read + write the 9 feelings (angry ↔ hungry look alike; happy ≠ great) · man–men, woman–women, child–children, person–people
 *   (+ boy–boys, girl–girls, baby–babies; no plural rules) · NEW: The boy isn't sad. / The boys aren't sad. (is not = isn't, are not = aren't)
 *   · the feeling word never changes with "more than one" · negatives only with a clear contrast (never "hungry → not thirsty").
 * Fixes to the handout: Ex12 "The baby are" → "The babies are"; Ex11 #3 "The girl ___ happy." → "___ sad." (isn't), so is / are / isn't / aren't come twice each.
 */
(function () {
  const F3 = (n) => "@f3/img/" + n;
  const FEEL = (w, spell) => ({ label: w, img: F3("fe-" + w), spell });
  const PPL = (w) => ({ label: w, img: "p-" + w });
  /* Match the feelings: read the word → the SAME person in 3 feelings (F3 HW pictures); the word asked is never F3's answer for that set */
  const match = (w, right, a, b) => ({ prompt: { text: w, say: { word: w } }, opts: [right, a, b].map((x) => ({ img: F3("hw" + x) })), answer: 0 });
  /* One or more? — a NEW picture → one / more than one; the third word changes the person, never children / people next to boys / girls */
  const count = (pic, w, a, b) => ({ prompt: { img: pic, say: { word: w } }, opts: [w, a, b].map((x) => ({ text: x })), answer: 0 });
  /* Is, are, isn't or aren't? (HW Ex11) */
  const FOUR = ["is", "are", "isn't", "aren't"];
  const form = (pic, text, right) => {
    const full = text.replace("___", right);
    return { prompt: { img: pic, text, say: full }, opts: FOUR.map((x) => ({ text: x })), answer: FOUR.indexOf(right), fixedOrder: true, fix: full };
  };
  const ONE = { "aren't": "One: isn't! More than one: aren't.", is: "Look! The word is crossed out. Say isn't!" };
  const MORE = { "isn't": "More than one: aren't!", are: "Look! The word is crossed out. Say aren't!" };

  window.LESSON = {
    id: "F4",
    unit: "Unit F · People around us",
    title: "Read & Write: Not Happy!",
    subtitle: "Lesson 4 · Feelings & states (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/f4/img/",
    aud: "assets/f4/audio/",
    finishLine: "Hooray! You can read and write about feelings!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "p-babies",     awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "x-boy-angry",  awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "cmp-1",        awning: "#4aa3a2" }
    ],
    focus: {
      [F3("scene-rooms")]: { x: 0, y: 4, w: 100, h: 94 },
      "g-boy-happy": { x: 30, y: 10, w: 40, h: 88 }, "g-boy-sad": { x: 30, y: 24, w: 40, h: 74 }, "g-boys-happy": { x: 26, y: 10, w: 48, h: 88 }, "g-boys-sad": { x: 26, y: 24, w: 48, h: 74 }
    },
    mapDeco: [
      { img: F3("fe-angry"), x: 74, y: 4, r: 8 },
      { img: F3("fe-hungry"), x: 6, y: 44, r: -8 },
      { img: F3("fe-great"), x: 82, y: 78, r: 8 }
    ],

    words: {
      happy: FEEL("happy", "h[a]ppy"), great: FEEL("great", "gr[ea]t"), sad: FEEL("sad", "s[a]d"), angry: FEEL("angry", "[a]ngry"),
      hungry: FEEL("hungry", "h[u]ngry"), thirsty: FEEL("thirsty", "th[i]rsty"), tired: FEEL("tired", "t[i]r[e]d"), hot: FEEL("hot", "h[o]t"), cold: FEEL("cold", "c[o]ld"),
      boy: PPL("boy"), boys: PPL("boys"), girl: PPL("girl"), girls: PPL("girls"), baby: PPL("baby"), babies: PPL("babies"),
      man: PPL("man"), men: PPL("men"), woman: PPL("woman"), women: PPL("women"), child: PPL("child"), children: PPL("children"), person: PPL("person"), people: PPL("people")
    },
    confusable: { angry: "hungry", hungry: "angry", happy: "great", great: "happy", hot: "cold", cold: "hot", tired: "angry", thirsty: "hungry", sad: "happy",
      boy: "boys", boys: "boy", girl: "girls", girls: "girl", baby: "babies", babies: "baby", man: "men", men: "man", woman: "women", women: "woman",
      child: "children", children: "child", person: "people", people: "person" },

    /* Mental model: Ben's house again (F3) — now we READ the feelings in the three rooms */
    street: {
      scene: F3("scene-rooms"),
      name: "Ben's house",
      carts: [
        { id: "hall",    name: "The hall",        scene: F3("room-hall"),    foods: ["great", "happy", "sad"],     hot: { x: 1,  y: 26, w: 27, h: 66 } },
        { id: "kitchen", name: "The kitchen",     scene: F3("room-kitchen"), foods: ["hot", "hungry", "thirsty"], hot: { x: 34, y: 24, w: 28, h: 58 } },
        { id: "living",  name: "The living room", scene: F3("room-living"),  foods: ["tired", "cold", "angry"],    hot: { x: 68, y: 26, w: 31, h: 68 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read + write the feelings · one → more than one ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the feelings", skipLabel: "Go to Ben's house ▶",
            cues: [
              { scene: F3("scene-rooms"), line: { text: "Hi again! Remember the feelings? Now let's read them!", who: "kim" } },
              { scene: F3("room-hall"), clear: true, food: "happy", wordFirst: true, line: { text: "Happy." } },
              { scene: F3("room-hall"), food: "great", wordFirst: true, line: { text: "Great. Two thumbs up! Great is not happy." } },
              { scene: F3("room-hall"), food: "sad", wordFirst: true, line: { text: "Sad." } },
              { scene: F3("room-living"), clear: true, food: "angry", wordFirst: true, line: { text: "Angry." } },
              { scene: F3("room-kitchen"), clear: true, food: "hungry", wordFirst: true, line: { text: "Hungry. Angry, hungry… they look the same! Only the start is different." } },
              { scene: F3("room-kitchen"), food: "thirsty", wordFirst: true, line: { text: "Thirsty. Look for the I." } },
              { scene: F3("room-living"), clear: true, food: "tired", wordFirst: true, line: { text: "Tired. I, then E." } },
              { scene: F3("room-kitchen"), clear: true, food: "hot", wordFirst: true, line: { text: "Hot." } },
              { scene: F3("room-living"), clear: true, food: "cold", wordFirst: true, line: { text: "Cold." } },
              { scene: "p-boy", clear: true, food: "boy", wordFirst: true, line: { text: "Now, one or more? One boy." } },
              { scene: "p-boys", food: "boys", wordFirst: true, line: { text: "Two boys! Add an S." } },
              { scene: "p-girls", clear: true, food: "girls", wordFirst: true, line: { text: "One girl, two girls." } },
              { scene: "p-babies", clear: true, food: "babies", wordFirst: true, line: { text: "One baby, two babies!" } },
              { scene: "p-man", clear: true, food: "man", wordFirst: true, line: { text: "One man." } },
              { scene: "p-men", food: "men", wordFirst: true, line: { text: "Three men! Not mans: men." } },
              { scene: "p-woman", clear: true, food: "woman", wordFirst: true, line: { text: "One woman." } },
              { scene: "p-women", food: "women", wordFirst: true, line: { text: "Two women! Women." } },
              { scene: "p-child", clear: true, food: "child", wordFirst: true, line: { text: "One child." } },
              { scene: "p-children", food: "children", wordFirst: true, line: { text: "Four children! Boys and girls: children." } },
              { scene: "p-person", clear: true, food: "person", wordFirst: true, line: { text: "One person." } },
              { scene: "p-people", food: "people", wordFirst: true, line: { text: "Two people! People." } },
              { scene: F3("scene-rooms"), clear: true, line: { text: "Now tap the rooms. Read the feelings and listen!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the feelings", instruction: "Tap a room. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Match the feelings (Ex3): the word → the same person in 3 feelings */
          { type: "choose", id: "v-p1", skill: "R", title: "Match the feelings",
            intro: "Read the feeling. Tap the right picture!",
            items: [
              match("hungry", "1-b", "1-a", "1-c"), match("thirsty", "6-a", "6-b", "6-c"), match("great", "7-b", "7-a", "8-a"),
              match("cold", "2-c", "2-a", "2-b"), match("hot", "3-b", "3-a", "3-c"), match("cold", "4-b", "4-a", "4-c"),
              match("tired", "5-b", "5-a", "5-c"), match("angry", "8-c", "8-a", "8-b")
            ] },

          /* P2 · Writing — Complete the words (Ex4 / HW Ex10): the gap is on the hard letter */
          { type: "spell", id: "v-p2", skill: "W", title: "Complete the words",
            intro: "Look at the face. Tap the missing letters!",
            items: [{ word: "angry", gaps: [0], decoys: "u" }, { word: "hungry", gaps: [1], decoys: "a" }, { word: "thirsty", gaps: [2], decoys: "eu" },
              { word: "tired", gaps: [1, 3], decoys: "a" }, { word: "great", gaps: [2, 3], decoys: "i" }, { word: "cold", gaps: [1], decoys: "a" }] },

          /* P3 · Reading — One or more? (Ex6 / Ex7): NEW pictures, count → the word */
          { type: "choose", id: "v-p3", skill: "R", title: "One or more?",
            intro: "Look and count. One or more? Tap the right word!",
            items: [
              count("hw-baby-sad", "baby", "babies", "man"), count("hw-girl-happy", "girl", "girls", "woman"), count("n-boy-angry", "boy", "boys", "man"),
              count("q-men", "men", "man", "women"), count("q-babies", "babies", "baby", "women"), count("q-people", "people", "person", "men"),
              count("n-children-happy", "children", "child", "women"), count("n-women-hot", "women", "woman", "men")
            ] },

          { type: "recap", id: "v-recap", title: "Your words", heading: "Feelings · More than one",
            words: ["happy", "great", "sad", "angry", "hungry", "thirsty", "tired", "hot", "cold", "boys", "girls", "babies", "men", "women", "children", "people"],
            scores: [["v-p1", "📖 Match the feelings"], ["v-p2", "✏️ Complete the words"], ["v-p3", "📖 One or more?"]] }
        ]
      },

      /* ============================ GRAMMAR: is not → isn't · are not → aren't ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Not sad!", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "g-boy-happy", strip: "The boy <b>is</b> happy.", line: { text: "Look at the boy. The boy is happy." } },
              { scene: "g-boy-happy-x", strip: "The boy is <b class='m'>not</b> sad.", line: { text: "Is he sad? No! The boy is not sad." } },
              { scene: "g-boy-happy-x", strip: "is not = <b>isn't</b> · The boy <b>isn't</b> sad.", line: { text: "Is not… isn't. The boy isn't sad." } },
              { scene: "g-boys-happy-x", strip: "The boys <b>aren't</b> sad.", line: { text: "Two boys. They are happy. The boys are not sad. The boys aren't sad!" } },
              { scene: "g-boy-sad", strip: "The boy <b>isn't</b> happy. <b>He</b> is sad.", line: { text: "And now? The boy isn't happy. He is sad." } },
              { scene: "g-boys-sad", strip: "The boys <b>aren't</b> happy. <b>They</b> are sad.", line: { text: "The boys aren't happy. They are sad." } },
              { scene: "g-boys-sad", strip: "one → <b>isn't</b> &nbsp;·&nbsp; more than one → <b>aren't</b>",
                line: { text: "One: isn't. More than one: aren't. Sad stays sad! Now tap and read!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "isn't", img: "g-boy-happy-x", full: "The boy is not sad.", short: "The boy isn't sad." },
              { chunk: "aren't", img: "g-boys-happy-x", full: "The boys are not sad.", short: "The boys aren't sad." },
              { chunk: "isn't", img: "x-dog-cold", full: "The dog is not hot.", short: "The dog isn't hot." },
              { chunk: "aren't", img: "x-women-hot", full: "The women are not cold.", short: "The women aren't cold." }
            ] },

          /* P1 · Writing — Build the sentence (Ex8): the crossed-out word tells what to say; traps: is / are, isn't ↔ aren't */
          { type: "build", id: "g-p1", skill: "W", title: "Build the sentence",
            intro: "Look at the picture. The word on top is crossed out. Build the sentence!",
            items: [
              { img: "x-boy-angry", tiles: ["The boy", "isn't", "happy."], decoys: ["aren't", "is"], whyWrong: ONE },
              { img: "x-dog-cold", tiles: ["The dog", "isn't", "hot."], decoys: ["aren't", "is"], whyWrong: ONE },
              { img: "x-children-happy", tiles: ["The children", "aren't", "sad."], decoys: ["isn't", "are"], whyWrong: MORE },
              { img: "x-men-happy", tiles: ["The men", "aren't", "angry."], decoys: ["isn't", "are"], whyWrong: MORE },
              { img: "x-women-hot", tiles: ["The women", "aren't", "cold."], decoys: ["isn't", "are"], whyWrong: MORE },
              { img: "x-boys-sad", tiles: ["The boys", "aren't", "happy."], decoys: ["isn't", "are"], whyWrong: MORE }
            ] },

          /* P2 · Reading — Is, are, isn't or aren't? (HW Ex11 + 4 new): each answer twice */
          { type: "choose", id: "g-p2", skill: "R", title: "Is, are, isn't or aren't?",
            intro: "Look at the picture. Read the sentence. Tap the right word!",
            items: [
              form("hw-baby-sad", "The baby ___ sad.", "is"), form("hw-men-hot", "The men ___ hot.", "are"),
              form("hw-girl-happy", "The girl ___ sad.", "isn't"), form("hw-children-cold", "The children ___ hot.", "aren't"),
              form("n-people-tired", "The people ___ tired.", "are"), form("n-boy-angry", "The boy ___ happy.", "isn't"),
              form("n-dog-cold", "The dog ___ cold.", "is"), form("g-boys-happy", "The boys ___ sad.", "aren't")
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "✏️ Build the sentence"], ["g-p2", "📖 Is, are, isn't or aren't?"]] }
        ]
      },

      /* ============================ LET'S TALK: How is / How are …? (recycled, read) → Compare the pictures (HW Ex12) ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "hw-baby-sad", q: "How is the baby?", a: "The baby is sad.", chunk: "is" },
              { img: "hw-men-hot", q: "How are the men?", a: "They are hot.", chunk: "are" },
              { img: "hw-girl-happy", q: "How is the girl?", a: "She is happy.", chunk: "is" },
              { img: "hw-children-cold", q: "How are the children?", a: "They are cold.", chunk: "are" }
            ] },

          /* P1 · Writing — Compare the pictures (HW Ex12): the same people, new feelings; each gap has ONE word true for its picture */
          { type: "gaptext", id: "f-p1", skill: "W", title: "Compare the pictures", heading: "Compare the pictures", wordsOnly: true, showPic: true,
            intro: "Look at the two pictures. The feelings change! Tap the word that fits!",
            pages: [
              { img: "cmp-1", text: "The man is {happy|sad}. The women are {sad|happy}. The babies are {cold|hot}.",
                line: "The man is happy. The women are sad. The babies are cold." },
              { img: "cmp-2", text: "Now the man isn't {happy|sad}. The women aren't {sad|happy}. The babies aren't {cold|hot}.",
                line: "Now the man isn't happy. The women aren't sad. The babies aren't cold." },
              { img: "cmp-2", text: "The man is {sad|happy}. The women are {happy|sad}. The babies are {hot|cold}.",
                line: "The man is sad. The women are happy. The babies are hot." }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "✏️ Compare the pictures"]] }
        ]
      }
    ]
  };
})();
