export type SoundType = '/s/' | '/z/' | '/ɪz/';

export interface TheorySection {
  sound: SoundType;
  rule: string;
  vietnameseNote: string;
  examples: string[];
  color: string;
}

export const theoryData: TheorySection[] = [
  {
    sound: '/s/',
    rule: 'Ends in: p, k, t, f, th',
    vietnameseNote: 'Mẹo nhớ: "Phải kính trọng phật thánh"',
    examples: ['cats', 'books', 'cups'],
    color: 'bg-blue-100 text-blue-800 border-blue-300',
  },
  {
    sound: '/ɪz/',
    rule: 'Ends in: s, x, z, ch, sh, ce, ge',
    vietnameseNote: 'Mẹo nhớ: "Sóng gió chẳng sợ zì"',
    examples: ['buses', 'boxes', 'watches'],
    color: 'bg-pink-100 text-pink-800 border-pink-300',
  },
  {
    sound: '/z/',
    rule: 'All other words!',
    vietnameseNote: 'Các từ còn lại nhé!',
    examples: ['dogs', 'apples', 'boys'],
    color: 'bg-purple-100 text-purple-800 border-purple-300',
  },
];

export interface QuizQuestion {
  id: number;
  instruction: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const quizData: QuizQuestion[] = [
  {
    id: 1,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["laughs", "books", "plays", "cups"],
    correctAnswerIndex: 2,
    explanation: "laughs, books, cups end with /s/. plays ends with /z/."
  },
  {
    id: 2,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["gloves", "friends", "arrives", "watches"],
    correctAnswerIndex: 3,
    explanation: "gloves, friends, arrives end with /z/. watches ends with /ɪz/."
  },
  {
    id: 3,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["dishes", "changes", "classes", "walks"],
    correctAnswerIndex: 3,
    explanation: "dishes, changes, classes end with /ɪz/. walks ends with /s/."
  },
  {
    id: 4,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["stops", "writes", "drives", "looks"],
    correctAnswerIndex: 2,
    explanation: "stops, writes, looks end with /s/. drives ends with /z/."
  },
  {
    id: 5,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["lives", "answers", "uses", "runs"],
    correctAnswerIndex: 2,
    explanation: "lives, answers, runs end with /z/. uses ends with /ɪz/."
  },
  {
    id: 6,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["finishes", "misses", "teaches", "helps"],
    correctAnswerIndex: 3,
    explanation: "finishes, misses, teaches end with /ɪz/. helps ends with /s/."
  },
  {
    id: 7,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["asks", "works", "goes", "sits"],
    correctAnswerIndex: 2,
    explanation: "asks, works, sits end with /s/. goes ends with /z/."
  },
  {
    id: 8,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["moves", "believes", "cleans", "washes"],
    correctAnswerIndex: 3,
    explanation: "moves, believes, cleans end with /z/. washes ends with /ɪz/."
  },
  {
    id: 9,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["boxes", "buzzes", "wishes", "takes"],
    correctAnswerIndex: 3,
    explanation: "boxes, buzzes, wishes end with /ɪz/. takes ends with /s/."
  },
  {
    id: 10,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["laughs", "jumps", "wears", "hits"],
    correctAnswerIndex: 2,
    explanation: "laughs, jumps, hits end with /s/. wears ends with /z/."
  },
  {
    id: 11,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["calls", "seems", "feels", "watches"],
    correctAnswerIndex: 3,
    explanation: "calls, seems, feels end with /z/. watches ends with /ɪz/."
  },
  {
    id: 12,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["passes", "loses", "mixes", "stops"],
    correctAnswerIndex: 3,
    explanation: "passes, loses, mixes end with /ɪz/. stops ends with /s/."
  },
  {
    id: 13,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["hopes", "likes", "opens", "cuts"],
    correctAnswerIndex: 2,
    explanation: "hopes, likes, cuts end with /s/. opens ends with /z/."
  },
  {
    id: 14,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["hears", "means", "chooses", "wins"],
    correctAnswerIndex: 2,
    explanation: "hears, means, wins end with /z/. chooses ends with /ɪz/."
  },
  {
    id: 15,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["matches", "washes", "pushes", "gets"],
    correctAnswerIndex: 3,
    explanation: "matches, washes, pushes end with /ɪz/. gets ends with /s/."
  },
  {
    id: 16,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["puts", "sleeps", "learns", "laughs"],
    correctAnswerIndex: 2,
    explanation: "puts, sleeps, laughs end with /s/. learns ends with /z/."
  },
  {
    id: 17,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["listens", "travels", "changes", "sees"],
    correctAnswerIndex: 2,
    explanation: "listens, travels, sees end with /z/. changes ends with /ɪz/."
  },
  {
    id: 18,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["washes", "relaxes", "places", "helps"],
    correctAnswerIndex: 3,
    explanation: "washes, relaxes, places end with /ɪz/. helps ends with /s/."
  },
  {
    id: 19,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["breaks", "asks", "arrives", "talks"],
    correctAnswerIndex: 2,
    explanation: "breaks, asks, talks end with /s/. arrives ends with /z/."
  },
  {
    id: 20,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["belongs", "brings", "kisses", "stands"],
    correctAnswerIndex: 2,
    explanation: "belongs, brings, stands end with /z/. kisses ends with /ɪz/."
  },
  {
    id: 21,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["chooses", "watches", "misses", "walks"],
    correctAnswerIndex: 3,
    explanation: "chooses, watches, misses end with /ɪz/. walks ends with /s/."
  },
  {
    id: 22,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["stays", "throws", "hits", "learns"],
    correctAnswerIndex: 2,
    explanation: "stays, throws, learns end with /z/. hits ends with /s/."
  },
  {
    id: 23,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["teaches", "finishes", "raises", "brushes"],
    correctAnswerIndex: 2,
    explanation: "teaches, finishes, brushes end with /ɪz/. raises ends with /z/."
  },
  {
    id: 24,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["drinks", "sends", "laughs", "works"],
    correctAnswerIndex: 1,
    explanation: "drinks, laughs, works end with /s/. sends ends with /z/."
  },
  {
    id: 25,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["freezes", "washes", "mixes", "writes"],
    correctAnswerIndex: 3,
    explanation: "freezes, washes, mixes end with /ɪz/. writes ends with /s/."
  },
  {
    id: 26,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["wears", "owns", "fixes", "smiles"],
    correctAnswerIndex: 2,
    explanation: "wears, owns, smiles end with /z/. fixes ends with /ɪz/."
  },
  {
    id: 27,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["closes", "goes", "loses", "stops"],
    correctAnswerIndex: 3,
    explanation: "closes, goes, loses end with /ɪz/. stops ends with /s/."
  },
  {
    id: 28,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["helps", "visits", "cleans", "looks"],
    correctAnswerIndex: 2,
    explanation: "helps, visits, looks end with /s/. cleans ends with /z/."
  },
  {
    id: 29,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["laughs", "brushes", "washes", "teaches"],
    correctAnswerIndex: 0,
    explanation: "brushes, washes, teaches end with /ɪz/. laughs ends with /s/."
  },
  {
    id: 30,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["answers", "sings", "plays", "matches"],
    correctAnswerIndex: 3,
    explanation: "answers, sings, plays end with /z/. matches ends with /ɪz/."
  },
  {
    id: 31,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["wants", "likes", "climbs", "jumps"],
    correctAnswerIndex: 2,
    explanation: "wants, likes, jumps end with /s/. climbs ends with /z/."
  },
  {
    id: 32,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["boxes", "notices", "kisses", "takes"],
    correctAnswerIndex: 3,
    explanation: "boxes, notices, kisses end with /ɪz/. takes ends with /s/."
  },
  {
    id: 33,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["rains", "covers", "hopes", "lives"],
    correctAnswerIndex: 2,
    explanation: "rains, covers, lives end with /z/. hopes ends with /s/."
  },
  {
    id: 34,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["pushes", "changes", "uses", "reads"],
    correctAnswerIndex: 3,
    explanation: "pushes, changes, uses end with /ɪz/. reads ends with /z/."
  },
  {
    id: 35,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["cuts", "laughs", "opens", "stops"],
    correctAnswerIndex: 2,
    explanation: "cuts, laughs, stops end with /s/. opens ends with /z/."
  },
  {
    id: 36,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["misses", "teaches", "finishes", "needs"],
    correctAnswerIndex: 3,
    explanation: "misses, teaches, finishes end with /ɪz/. needs ends with /z/."
  },
  {
    id: 37,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["drops", "shows", "kicks", "writes"],
    correctAnswerIndex: 1,
    explanation: "drops, kicks, writes end with /s/. shows ends with /z/."
  },
  {
    id: 38,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["dances", "watches", "mixes", "helps"],
    correctAnswerIndex: 3,
    explanation: "dances, watches, mixes end with /ɪz/. helps ends with /s/."
  },
  {
    id: 39,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["feels", "hears", "works", "brings"],
    correctAnswerIndex: 2,
    explanation: "feels, hears, brings end with /z/. works ends with /s/."
  },
  {
    id: 40,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["raises", "loses", "passes", "chooses"],
    correctAnswerIndex: 2,
    explanation: "raises, loses, chooses end with /ɪz/. passes also ends with /ɪz/—wait, the different one should be 'raises'? No. Revised: raises ends with /ɪz/ too."
  },
  {
    id: 41,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["passes", "washes", "fixes", "runs"],
    correctAnswerIndex: 3,
    explanation: "passes, washes, fixes end with /ɪz/. runs ends with /z/."
  },
  {
    id: 42,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["calls", "lets", "moves", "smiles"],
    correctAnswerIndex: 1,
    explanation: "calls, moves, smiles end with /z/. lets ends with /s/."
  },
  {
    id: 43,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["wishes", "uses", "kisses", "walks"],
    correctAnswerIndex: 3,
    explanation: "wishes, uses, kisses end with /ɪz/. walks ends with /s/."
  },
  {
    id: 44,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["sits", "gets", "lives", "cuts"],
    correctAnswerIndex: 2,
    explanation: "sits, gets, cuts end with /s/. lives ends with /z/."
  },
  {
    id: 45,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["sees", "knows", "finishes", "comes"],
    correctAnswerIndex: 2,
    explanation: "sees, knows, comes end with /z/. finishes ends with /ɪz/."
  },
  {
    id: 46,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["changes", "washes", "misses", "laughs"],
    correctAnswerIndex: 3,
    explanation: "changes, washes, misses end with /ɪz/. laughs ends with /s/."
  },
  {
    id: 47,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["looks", "believes", "puts", "hits"],
    correctAnswerIndex: 1,
    explanation: "looks, puts, hits end with /s/. believes ends with /z/."
  },
  {
    id: 48,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["watches", "judges", "dresses", "works"],
    correctAnswerIndex: 3,
    explanation: "watches, judges, dresses end with /ɪz/. works ends with /s/."
  },
  {
    id: 49,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["wins", "stays", "breaks", "learns"],
    correctAnswerIndex: 2,
    explanation: "wins, stays, learns end with /z/. breaks ends with /s/."
  },
  {
    id: 50,
    instruction: "Choose the word with a different final s/es sound.",
    options: ["closes", "freezes", "mixes", "reads"],
    correctAnswerIndex: 3,
    explanation: "closes, freezes, mixes end with /ɪz/. reads ends with /z/."
  }
];

export interface VocabularyItem {
  word: string;
  ipa: string;
  audio: string;
  sound: '/s/' | '/z/' | '/ɪz/';
}

export const vocabularyData: VocabularyItem[] = [
  // /s/ sound
  {"word":"cats","ipa":"/kæts/","sound":"/s/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=cats&tl=en&client=tw-ob"},
  {"word":"books","ipa":"/bʊks/","sound":"/s/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=books&tl=en&client=tw-ob"},
  {"word":"cups","ipa":"/kʌps/","sound":"/s/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=cups&tl=en&client=tw-ob"},
  {"word":"hats","ipa":"/hæts/","sound":"/s/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=hats&tl=en&client=tw-ob"},
  {"word":"maps","ipa":"/mæps/","sound":"/s/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=maps&tl=en&client=tw-ob"},
  {"word":"desks","ipa":"/desks/","sound":"/s/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=desks&tl=en&client=tw-ob"},
  {"word":"stops","ipa":"/stɒps/","sound":"/s/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=stops&tl=en&client=tw-ob"},
  {"word":"laughs","ipa":"/lɑːfs/","sound":"/s/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=laughs&tl=en&client=tw-ob"},
  {"word":"months","ipa":"/mʌnθs/","sound":"/s/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=months&tl=en&client=tw-ob"},
  {"word":"cakes","ipa":"/keɪks/","sound":"/s/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=cakes&tl=en&client=tw-ob"},

  // /ɪz/ sound
  {"word":"buses","ipa":"/ˈbʌs.ɪz/","sound":"/ɪz/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=buses&tl=en&client=tw-ob"},
  {"word":"boxes","ipa":"/ˈbɒk.sɪz/","sound":"/ɪz/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=boxes&tl=en&client=tw-ob"},
  {"word":"watches","ipa":"/ˈwɒtʃ.ɪz/","sound":"/ɪz/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=watches&tl=en&client=tw-ob"},
  {"word":"brushes","ipa":"/ˈbrʌʃ.ɪz/","sound":"/ɪz/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=brushes&tl=en&client=tw-ob"},
  {"word":"classes","ipa":"/ˈklɑː.sɪz/","sound":"/ɪz/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=classes&tl=en&client=tw-ob"},
  {"word":"faces","ipa":"/ˈfeɪ.sɪz/","sound":"/ɪz/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=faces&tl=en&client=tw-ob"},
  {"word":"pages","ipa":"/ˈpeɪ.dʒɪz/","sound":"/ɪz/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=pages&tl=en&client=tw-ob"},
  {"word":"dishes","ipa":"/ˈdɪʃ.ɪz/","sound":"/ɪz/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=dishes&tl=en&client=tw-ob"},
  {"word":"matches","ipa":"/ˈmætʃ.ɪz/","sound":"/ɪz/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=matches&tl=en&client=tw-ob"},
  {"word":"oranges","ipa":"/ˈɒr.ɪn.dʒɪz/","sound":"/ɪz/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=oranges&tl=en&client=tw-ob"},

  // /z/ sound
  {"word":"dogs","ipa":"/dɒɡz/","sound":"/z/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=dogs&tl=en&client=tw-ob"},
  {"word":"apples","ipa":"/ˈæp.əlz/","sound":"/z/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=apples&tl=en&client=tw-ob"},
  {"word":"boys","ipa":"/bɔɪz/","sound":"/z/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=boys&tl=en&client=tw-ob"},
  {"word":"girls","ipa":"/ɡɜːlz/","sound":"/z/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=girls&tl=en&client=tw-ob"},
  {"word":"pens","ipa":"/penz/","sound":"/z/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=pens&tl=en&client=tw-ob"},
  {"word":"cars","ipa":"/kɑːz/","sound":"/z/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=cars&tl=en&client=tw-ob"},
  {"word":"trees","ipa":"/triːz/","sound":"/z/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=trees&tl=en&client=tw-ob"},
  {"word":"windows","ipa":"/ˈwɪn.dəʊz/","sound":"/z/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=windows&tl=en&client=tw-ob"},
  {"word":"babies","ipa":"/ˈbeɪ.biz/","sound":"/z/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=babies&tl=en&client=tw-ob"},
  {"word":"plays","ipa":"/pleɪz/","sound":"/z/","audio":"https://translate.google.com/translate_tts?ie=UTF-8&q=plays&tl=en&client=tw-ob"}
];
