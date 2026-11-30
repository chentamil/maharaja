/* =====================================================================
 * Little Hands – lesson data (content only, no app logic)
 * ---------------------------------------------------------------------
 * Every language is one object in LITTLE_HANDS_LANGUAGES.
 * Every lesson = one letter. Strokes are drawn on a 100 x 100 grid
 * (0,0 = top-left). Write each stroke with stroke("SVG path").
 * The helper reads the start + end coordinates from the path, so the
 * stored data always contains: number, start, end, path, direction.
 * ===================================================================== */

/** Build one stroke object from an SVG path string (absolute commands). */
function stroke(path) {
  const nums = path.match(/-?\d+(\.\d+)?/g).map(Number);
  return {
    path: path,
    start: { x: nums[0], y: nums[1] },
    end: { x: nums[nums.length - 2], y: nums[nums.length - 1] },
    direction: "forward" // arrows follow the path from start to end
  };
}

/** Number strokes 1..n in writing order. */
function strokes() {
  return Array.from(arguments).map(function (s, i) {
    return Object.assign({ number: i + 1 }, stroke(s));
  });
}

const EN_UI = {
  instructions: "Start at the green dot and follow the arrows!",
  freeDraw: "Look at the letter and draw it!",
  praise: ["Great job!", "Wonderful!", "Keep going!", "You are doing amazing!", "Super star!"],
  done: "You did it!",
  another: "Let's try another letter!",
  placeholderNote: ""
};

const LITTLE_HANDS_LANGUAGES = [
  {
    code: "en",
    category: "alphabets",
    name: "English",
    nativeLabel: "English",
    sample: "Aa",
    theme: "sky",
    fontFamily: "'Baloo 2', 'Fredoka', system-ui, sans-serif",
    ui: EN_UI,
    lessons: [
      { letter: "A", word: "Apple", meaning: "Apple", image: "🍎", strokes: strokes("M50 15 L22 85", "M50 15 L78 85", "M33 58 L67 58") },
      { letter: "B", word: "Ball", meaning: "Ball", image: "⚽", strokes: strokes("M30 15 L30 85", "M30 15 C70 15 70 50 30 50", "M30 50 C78 50 78 85 30 85") },
      { letter: "C", word: "Cat", meaning: "Cat", image: "🐱", strokes: strokes("M72 25 C55 8 22 18 22 50 C22 82 55 92 72 75") },
      { letter: "D", word: "Dog", meaning: "Dog", image: "🐶", strokes: strokes("M30 15 L30 85", "M30 15 C82 15 82 85 30 85") },
      { letter: "E", word: "Elephant", meaning: "Elephant", image: "🐘", strokes: strokes("M30 15 L30 85", "M30 15 L72 15", "M30 50 L65 50", "M30 85 L72 85") },
      { letter: "F", word: "Fish", meaning: "Fish", image: "🐟", strokes: strokes("M30 15 L30 85", "M30 15 L72 15", "M30 50 L65 50") },
      { letter: "G", word: "Grapes", meaning: "Grapes", image: "🍇", strokes: strokes("M72 25 C55 8 22 18 22 50 C22 82 60 92 74 70 L74 55", "M56 55 L74 55") },
      { letter: "H", word: "House", meaning: "House", image: "🏠", strokes: strokes("M28 15 L28 85", "M72 15 L72 85", "M28 50 L72 50") },
      { letter: "I", word: "Ice cream", meaning: "Ice cream", image: "🍦", strokes: strokes("M50 15 L50 85", "M34 15 L66 15", "M34 85 L66 85") },
      { letter: "J", word: "Juice", meaning: "Juice", image: "🧃", strokes: strokes("M65 15 L65 68 C65 90 30 90 30 70", "M45 15 L80 15") },
      { letter: "K", word: "Kite", meaning: "Kite", image: "🪁", strokes: strokes("M30 15 L30 85", "M72 15 L30 55", "M42 46 L74 85") },
      { letter: "L", word: "Lion", meaning: "Lion", image: "🦁", strokes: strokes("M32 15 L32 85", "M32 85 L72 85") },
      { letter: "M", word: "Moon", meaning: "Moon", image: "🌙", strokes: strokes("M22 85 L22 15", "M22 15 L50 60", "M50 60 L78 15", "M78 15 L78 85") },
      { letter: "N", word: "Nest", meaning: "Nest", image: "🪺", strokes: strokes("M27 85 L27 15", "M27 15 L73 85", "M73 85 L73 15") },
      { letter: "O", word: "Orange", meaning: "Orange", image: "🍊", strokes: strokes("M50 15 C12 15 12 85 50 85 C88 85 88 15 50 15") },
      { letter: "P", word: "Parrot", meaning: "Parrot", image: "🦜", strokes: strokes("M30 15 L30 85", "M30 15 C76 15 76 52 30 52") },
      { letter: "Q", word: "Queen", meaning: "Queen", image: "👸", strokes: strokes("M50 15 C12 15 12 85 50 85 C88 85 88 15 50 15", "M58 66 L78 88") },
      { letter: "R", word: "Rabbit", meaning: "Rabbit", image: "🐰", strokes: strokes("M30 15 L30 85", "M30 15 C76 15 76 52 30 52", "M45 52 L74 85") },
      { letter: "S", word: "Sun", meaning: "Sun", image: "☀️", strokes: strokes("M70 25 C60 10 28 12 30 32 C32 50 70 48 70 68 C70 90 34 90 28 75") },
      { letter: "T", word: "Tree", meaning: "Tree", image: "🌳", strokes: strokes("M22 15 L78 15", "M50 15 L50 85") },
      { letter: "U", word: "Umbrella", meaning: "Umbrella", image: "☂️", strokes: strokes("M27 15 L27 62 C27 92 73 92 73 62 L73 15") },
      { letter: "V", word: "Van", meaning: "Van", image: "🚐", strokes: strokes("M22 15 L50 85", "M50 85 L78 15") },
      { letter: "W", word: "Whale", meaning: "Whale", image: "🐳", strokes: strokes("M15 15 L32 85", "M32 85 L50 35", "M50 35 L68 85", "M68 85 L85 15") },
      { letter: "X", word: "Xylophone", meaning: "Xylophone", image: "🎼", strokes: strokes("M25 15 L75 85", "M75 15 L25 85") },
      { letter: "Y", word: "Yo-yo", meaning: "Yo-yo", image: "🪀", strokes: strokes("M25 15 L50 50", "M75 15 L50 50", "M50 50 L50 85") },
      { letter: "Z", word: "Zebra", meaning: "Zebra", image: "🦓", strokes: strokes("M25 15 L75 15", "M75 15 L25 85", "M25 85 L75 85") }
    ]
  },


  /* NUMBERS 0–9 – same tracing engine, same data shape as letters. */
  {
    code: "num",
    category: "numbers",
    name: "Numbers",
    nativeLabel: "Numbers",
    sample: "123",
    theme: "mango",
    fontFamily: "'Baloo 2', 'Fredoka', system-ui, sans-serif",
    ui: EN_UI,
    lessons: [
      { letter: "0", word: "Zero", meaning: "Zero – an empty jar", image: "🫙", strokes: strokes("M50 15 C20 15 20 85 50 85 C80 85 80 15 50 15") },
      { letter: "1", word: "One", meaning: "One Sun", image: "☀️", strokes: strokes("M36 28 L52 15 L52 85") },
      { letter: "2", word: "Two", meaning: "Two Apples", image: "🍎🍎", strokes: strokes("M28 30 C30 10 72 10 72 33 C72 52 40 65 28 85 L74 85") },
      { letter: "3", word: "Three", meaning: "Three Stars", image: "⭐⭐⭐", strokes: strokes("M30 24 C44 8 72 14 70 33 C68 47 54 50 46 50 C70 50 76 70 68 80 C58 92 34 90 28 78") },
      { letter: "4", word: "Four", meaning: "Four Balloons", image: "🎈🎈🎈🎈", strokes: strokes("M58 15 L24 62 L78 62", "M60 15 L60 85") },
      { letter: "5", word: "Five", meaning: "Five Flowers", image: "🌸🌸🌸🌸🌸", strokes: strokes("M34 15 L31 47 C50 38 72 45 72 64 C72 88 40 92 28 78", "M34 15 L70 15") },
      { letter: "6", word: "Six", meaning: "Six Fish", image: "🐟🐟🐟🐟🐟🐟", strokes: strokes("M66 18 C40 10 26 35 27 60 C28 88 72 88 72 63 C72 42 34 42 28 62") },
      { letter: "7", word: "Seven", meaning: "Seven Ladybugs", image: "🐞🐞🐞🐞🐞🐞🐞", strokes: strokes("M28 15 L72 15 L42 85") },
      { letter: "8", word: "Eight", meaning: "Eight Butterflies", image: "🦋🦋🦋🦋🦋🦋🦋🦋", strokes: strokes("M50 15 C28 15 28 48 50 50 C74 52 74 85 50 85 C26 85 26 52 50 50 C72 48 72 15 50 15") },
      { letter: "9", word: "Nine", meaning: "Nine Balls", image: "⚽⚽⚽⚽⚽⚽⚽⚽⚽", strokes: strokes("M70 32 C66 12 30 12 30 34 C30 56 70 54 70 32 L70 85") }
    ]
  },

  /* ------------------------------------------------------------------
   * TAMIL – PLACEHOLDER STROKES
   * Verified handwriting stroke data is NOT yet available, so these
   * lessons have `placeholder: true` and `strokes: []`. The child sees
   * the real letter as a faint reference and can practise freely.
   * TO ADD VERIFIED DATA: replace `strokes: []` with
   *   strokes("M.. ..", "M.. ..")  (taken from a verified Tamil
   *   handwriting source, in authentic order) and remove `placeholder`.
   * ------------------------------------------------------------------ */
  {
    code: "ta",
    category: "alphabets",
    name: "Tamil",
    nativeLabel: "தமிழ்",
    sample: "அ",
    theme: "mango",
    fontFamily: "'Noto Sans Tamil', 'Latha', 'Tamil Sangam MN', sans-serif",
    ui: {
      instructions: "பச்சை புள்ளியில் தொடங்கி அம்புக்குறியைப் பின்பற்று!",
      freeDraw: "எழுத்தைப் பார்த்து எழுது!",
      praise: ["அருமை!", "மிகச் சிறப்பு!", "தொடர்ந்து எழுது!", "நீ அசத்துகிறாய்!"],
      done: "நீ செய்துவிட்டாய்!",
      another: "அடுத்த எழுத்தை முயற்சிப்போம்!",
      placeholderNote: "Guided strokes coming soon – practise freely"
    },
    lessons: [
      { letter: "அ", word: "அம்மா", meaning: "Mother", image: "👩", placeholder: true, strokes: [] },
      { letter: "ஆ", word: "ஆடு", meaning: "Goat", image: "🐐", placeholder: true, strokes: [] },
      { letter: "இ", word: "இலை", meaning: "Leaf", image: "🍃", placeholder: true, strokes: [] },
      { letter: "ஈ", word: "ஈ", meaning: "Fly", image: "🪰", placeholder: true, strokes: [] },
      { letter: "உ", word: "உடை", meaning: "Dress", image: "👗", placeholder: true, strokes: [] }
    ]
  },

  /* TELUGU – PLACEHOLDER STROKES (same rules as Tamil above) */
  {
    code: "te",
    category: "alphabets",
    name: "Telugu",
    nativeLabel: "తెలుగు",
    sample: "అ",
    theme: "berry",
    fontFamily: "'Noto Sans Telugu', 'Gautami', 'Telugu Sangam MN', sans-serif",
    ui: {
      instructions: "ఆకుపచ్చ చుక్క నుండి మొదలుపెట్టి బాణాలను అనుసరించు!",
      freeDraw: "అక్షరాన్ని చూసి రాయి!",
      praise: ["చాలా బాగుంది!", "అద్భుతం!", "ఇంకా రాయి!", "నువ్వు అదరగొడుతున్నావు!"],
      done: "నువ్వు సాధించావు!",
      another: "ఇంకో అక్షరం ప్రయత్నిద్దాం!",
      placeholderNote: "Guided strokes coming soon – practise freely"
    },
    lessons: [
      { letter: "అ", word: "అమ్మ", meaning: "Mother", image: "👩", placeholder: true, strokes: [] },
      { letter: "ఆ", word: "ఆవు", meaning: "Cow", image: "🐄", placeholder: true, strokes: [] },
      { letter: "ఇ", word: "ఇల్లు", meaning: "House", image: "🏠", placeholder: true, strokes: [] },
      { letter: "ఈ", word: "ఈగ", meaning: "Fly", image: "🪰", placeholder: true, strokes: [] },
      { letter: "ఉ", word: "ఉడుత", meaning: "Squirrel", image: "🐿️", placeholder: true, strokes: [] }
    ]
  }
];
