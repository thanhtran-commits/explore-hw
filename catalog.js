/* EXPLORE Homework — catalog of units and lessons (the home screens read this).
 * skills: what the lesson practises in class (DLP "Skill focus"). The engine only runs practice steps
 * whose `skill` is in the lesson pack's `skills` — L = Listening, S = Speaking, R = Reading, W = Writing.
 * ready:false → shown as "Coming soon".
 * Pictures (optional): cover = picture of the unit / lesson · bg = people-free theme scene behind the splash, the unit path
 * and the lesson roadmap (blurred + washed evenly by the engine).
 * Rewards (decision #57, optional per unit — a unit without them simply shows no carts / street / logo):
 *   nick, badge     short name + emoji placeholder on the passport cover (until the unit has its own logo art)
 *   logo            { img, text }: round badge; `text` is written on its empty ribbon
 *   street          { img, title, spots: [[x%, y%] centre of each chalk circle, one per lesson], cart: { w: width % of the street, base: wheels below the centre, % of its height } }
 *   rewardPrompt    the line on the "pick a reward" screen · rewardButton: its button (default "ADD TO MY STREET") · rewardGoal: under the street (*…* = bold) · logoSay: Kim's line when the logo is earned (a recorded line)
 *   lesson.rewards  the 3–4 things the child picks from when the lesson is finished: [{ id, img, name }]
 */
(function () {
  const cart = (id, name) => ({ id, img: "assets/unit-i/cart-" + id + ".webp", name });
  const pet = (id, name) => ({ id, img: "assets/unit-f/pet-" + id + ".webp", name });
  const costume = (id, name) => ({ id, img: "assets/unit-h/costume-" + id + ".webp", name });
  const monster = (id, name) => ({ id, img: "assets/unit-g/monster-" + id + ".webp", name });   /* Unit G: friendly monster guests, each shows a look / body word (unit language: no "beautiful" for it, numbers only a / two) */
  window.CATALOG = {
    splash: { bg: "assets/unit-i/bg-unit.webp" },
    units: [
      { id: "A", title: "At school", badge: "🎒" },
      { id: "B", title: "Unit B", badge: "📦" },
      { id: "C", title: "At the farm", nick: "The farm", badge: "🐄" },
      { id: "D", title: "Unit D", badge: "📦" },
      { id: "E", title: "Transportation", nick: "Transport", badge: "🚌" },
      {
        /* Unit F (F1 built 2026-11-26, F2 + F3 2026-11-30, F4 + F5 2026-12-01 on branch unit-f). Rewards: pets → "My Pet Park"
         * (Image Pipeline 12-02, theme approved by Thanh: bg-unit / bg-f5 / street / logo / 20 pets drawn; bg-f1…f4 from the slides). */
        id: "F", title: "People around us", nick: "Pet Park", badge: "🐾", ready: true,
        cover: "assets/f1/img/scene-main.webp", bg: "assets/unit-f/bg-unit.webp",
        logo: { img: "assets/unit-f/logo.webp", text: "PET PARK" },
        street: { img: "assets/unit-f/street.webp", title: "My Pet Park",
          spots: [[11.7, 81.6], [31, 81.6], [50, 81.6], [69.2, 81.6], [88.5, 81.6]], cart: { w: 17, base: 2 } },
        rewardPrompt: "Pick a pet for your park!",
        rewardButton: "ADD TO MY PARK",
        rewardGoal: "Fill all 5 spots to get the *Pet Park logo*!",
        logoSay: "Hooray! You finished People around us!",
        lessons: [
          { id: "F1", title: "Family members", skills: ["L", "S"], file: "lessons/f1.js", ready: true, cover: "assets/f1/img/scene-family.webp", bg: "assets/f1/img/scene-room.webp",
            rewards: [pet("puppy", "Puppy"), pet("kitten", "Kitten"), pet("bunny", "Bunny"), pet("hamster", "Hamster")] },
          { id: "F2", title: "Read and write: family & people", skills: ["R", "W"], file: "lessons/f2.js", ready: true, cover: "assets/f2/img/party-lila.webp", bg: "assets/f2/img/party-room.webp",
            rewards: [pet("parrot", "Parrot"), pet("goldfish", "Goldfish"), pet("turtle", "Turtle"), pet("guineapig", "Guinea pig")] },
          { id: "F3", title: "How are they?", skills: ["L", "S"], file: "lessons/f3.js", ready: true, cover: "assets/f3/img/scene-rooms.webp", bg: "assets/f3/img/scene-mess.webp",
            rewards: [pet("pony", "Pony"), pet("duckling", "Duckling"), pet("hedgehog", "Hedgehog"), pet("lamb", "Lamb")] },
          { id: "F4", title: "Read and write: feelings", skills: ["R", "W"], file: "lessons/f4.js", ready: true, cover: "assets/f4/img/p-babies.webp", bg: "assets/unit-f/bg-f4.webp",
            rewards: [pet("frog", "Frog"), pet("chick", "Chick"), pet("mouse", "Mouse"), pet("lizard", "Lizard")] },
          { id: "F5", title: "Who? How? Is…?", skills: ["L", "S", "R", "W"], file: "lessons/f5.js", review: true, ready: true, cover: "assets/f5/img/h-babies-tired.webp", bg: "assets/unit-f/bg-f5.webp",
            rewards: [pet("panda", "Panda"), pet("koala", "Koala"), pet("penguin", "Penguin"), pet("fox", "Fox")] }
        ]
      },
      {
        /* Unit G — G1, G2 built 2026-11-24, G3, G4, G5 2026-11-25 on branch unit-g; backgrounds (slides), 20 monster guests, party room + logo (Image Pipeline) 2026-11-30. */
        id: "G", title: "Appearance & body", nick: "Looks", badge: "👀", ready: true,
        cover: "assets/g1/img/scene-main.webp", bg: "assets/unit-g/bg-unit.webp",
        logo: { img: "assets/unit-g/logo.webp", text: "LOOKS" },
        street: { img: "assets/unit-g/street.webp", title: "My Monster Party",
          spots: [[12.76, 82.9], [31.43, 83.3], [50.21, 83.5], [68.8, 83.3], [87.63, 83.9]], cart: { w: 20, base: 1.6 } },
        rewardPrompt: "Pick a monster friend for the party!",
        rewardButton: "INVITE TO MY PARTY",
        rewardGoal: "Fill all 5 spots to get the *Looks logo*!",
        logoSay: "Hooray! You got the Looks logo!",   /* not "You finished Looks!": "Looks" alone can sound like the verb (QA 11-30) */
        lessons: [
          { id: "G1", title: "Describing characters", skills: ["L", "S"], file: "lessons/g1.js", ready: true, cover: "assets/g1/img/scene-album.webp", bg: "assets/unit-g/bg-g1.webp",
            rewards: [monster("tall", "Tall monster"), monster("small", "Small monster"), monster("big", "Big monster"), monster("short", "Short monster")] },
          { id: "G2", title: "Read and write: looks", skills: ["R", "W"], file: "lessons/g2.js", ready: true, cover: "assets/g2/img/ph-bigman.webp", bg: "assets/unit-g/bg-g2.webp",
            rewards: [monster("old", "Old monster"), monster("young", "Young monster"), monster("flower", "Flower monster"), monster("silly", "Silly monster")] },
          { id: "G3", title: "Body parts", skills: ["L", "S"], file: "lessons/g3.js", ready: true, cover: "assets/g3/img/scene-body.webp", bg: "assets/unit-g/bg-g3.webp",
            rewards: [monster("eyes", "Two big eyes"), monster("ears", "Two big ears"), monster("head", "A big head"), monster("hair", "Rainbow hair")] },
          { id: "G4", title: "Read and write: body", skills: ["R", "W"], file: "lessons/g4.js", ready: true, cover: "assets/g4/img/ph-robots.webp", bg: "assets/unit-g/bg-g4.webp",
            rewards: [monster("oneeye", "A big eye"), monster("feet", "Two big feet"), monster("mouth", "A big mouth"), monster("nose", "A big nose")] },
          { id: "G5", title: "Party guests: revision", skills: ["L", "S", "R", "W"], file: "lessons/g5.js", review: true, ready: true, cover: "assets/g5/img/scene-bags.webp", bg: "assets/unit-g/bg-g5.webp",
            rewards: [monster("heads", "Two heads"), monster("arms", "Two big arms"), monster("hands", "Two big hands"), monster("robot", "Robot")] }
        ]
      },
      {
        /* Unit H (H1–H5 built 2026-11-24/25). Rewards: costumes on a dress form → "My Dress-up Shop" (Image Pipeline 11-25; bg-h1 / bg-h3 from the slides). */
        id: "H", title: "Clothes", nick: "Dress-up", badge: "👕", ready: true,
        cover: "assets/h1/img/scene-main.webp", bg: "assets/unit-h/bg-unit.webp",
        logo: { img: "assets/unit-h/logo.webp", text: "DRESS-UP" },
        street: { img: "assets/unit-h/street.webp", title: "My Dress-up Shop",
          spots: [[12.5, 80.4], [30.73, 80.4], [49.64, 80.4], [68.23, 80.4], [86.46, 80.4]], cart: { w: 20, base: 1.6 } },
        rewardPrompt: "Pick a costume for your shop!",
        rewardButton: "ADD TO MY SHOP",
        rewardGoal: "Fill all 5 spots to get the *Dress-up logo*!",
        logoSay: "Hooray! You finished Dress-up!",
        lessons: [
          { id: "H1", title: "What are they wearing?", skills: ["L", "S"], file: "lessons/h1.js", ready: true, cover: "assets/h1/img/scene-main.webp", bg: "assets/unit-h/bg-h1.webp",
            rewards: [costume("pirate", "Pirate"), costume("princess", "Princess"), costume("superhero", "Superhero"), costume("wizard", "Wizard")] },
          { id: "H2", title: "Read and dress", skills: ["R", "W"], file: "lessons/h2.js", ready: true, cover: "assets/h2/img/g-jill-pink-skirt.webp", bg: "assets/unit-h/bg-h2.webp",
            rewards: [costume("fairy", "Fairy"), costume("clown", "Clown"), costume("ballerina", "Ballerina"), costume("cowboy", "Cowboy")] },
          { id: "H3", title: "Wearing or holding?", skills: ["L", "S"], file: "lessons/h3.js", ready: true, cover: "assets/h3/img/scene-main.webp", bg: "assets/unit-h/bg-h3.webp",
            rewards: [costume("chef", "Chef"), costume("doctor", "Doctor"), costume("firefighter", "Firefighter"), costume("police", "Police officer")] },
          { id: "H4", title: "Lost and Found", skills: ["R", "W"], file: "lessons/h4.js", ready: true, cover: "assets/h4/img/scene-box.webp", bg: "assets/unit-h/bg-h4.webp",
            rewards: [costume("astronaut", "Astronaut"), costume("knight", "Knight"), costume("ninja", "Ninja"), costume("sailor", "Sailor")] },
          { id: "H5", title: "Photo Day", skills: ["L", "S", "R", "W"], file: "lessons/h5.js", review: true, ready: true, cover: "assets/h5/img/scene-main.webp", bg: "assets/unit-h/bg-h5.webp",
            rewards: [costume("football", "Football player"), costume("builder", "Builder"), costume("farmer", "Farmer"), costume("explorer", "Explorer")] }
        ]
      },
      {
        id: "I", title: "Food & drink", nick: "Food Street", badge: "🛒", ready: true,
        cover: "assets/i1/img/scene-main.webp", bg: "assets/unit-i/bg-unit.webp",
        logo: { img: "assets/unit-i/logo.webp", text: "FOOD STREET" },
        street: { img: "assets/unit-i/street.webp", title: "My Food Street",
          spots: [[12.5, 73.5], [31.46, 73.5], [49.95, 73.5], [68.28, 73.5], [87.24, 73.5]], cart: { w: 18.6, base: 3 } },
        rewardPrompt: "Pick a cart for your Food Street!",
        rewardGoal: "Fill all 5 spots to get the *Food Street logo*!",
        logoSay: "Hooray! You finished Food Street!",
        lessons: [
          { id: "I1", title: "What are they eating?", skills: ["L", "S"], file: "lessons/i1.js", ready: true, cover: "assets/i1/img/scene-main.webp", bg: "assets/unit-i/bg-i1.webp",
            rewards: [cart("icecream", "Ice cream cart"), cart("noodle", "Noodle cart"), cart("fruit", "Fruit cart"), cart("popcorn", "Popcorn cart")] },
          { id: "I2", title: "Read and write: food", skills: ["R", "W"], file: "lessons/i2.js", ready: true, cover: "assets/i1/img/g-bill-burger.webp", bg: "assets/unit-i/bg-i2.webp",
            rewards: [cart("pizza", "Pizza cart"), cart("juice", "Juice cart"), cart("donut", "Donut cart"), cart("corn", "Corn cart")] },
          { id: "I3", title: "Eating or drinking?", skills: ["L", "S"], file: "lessons/i3.js", ready: true, cover: "assets/i3/img/scene-street5.webp", bg: "assets/unit-i/bg-i3.webp",
            rewards: [cart("lemonade", "Lemonade cart"), cart("smoothie", "Smoothie cart"), cart("tea", "Tea cart"), cart("milk", "Milk cart")] },
          { id: "I4", title: "Read and write: drinks & desserts", skills: ["R", "W"], file: "lessons/i4.js", ready: true, cover: "assets/i4/img/fs-scene.webp", bg: "assets/unit-i/bg-i4.webp",
            rewards: [cart("cake", "Cake cart"), cart("candy", "Candy cart"), cart("cookie", "Cookie cart"), cart("pancake", "Pancake cart")] },
          { id: "I5", title: "Breakfast, lunch and dinner", skills: ["L", "S", "R", "W"], file: "lessons/i5.js", review: true, ready: true, cover: "assets/i5/img/sky-lunch.webp", bg: "assets/unit-i/bg-i5.webp",
            rewards: [cart("soup", "Soup cart"), cart("sandwich", "Sandwich cart"), cart("hotdog", "Hot dog cart"), cart("dumpling", "Dumpling cart")] }
        ]
      },
      { id: "J", title: "Actions & activities", nick: "Actions", badge: "🏃" }
    ]
  };
})();
