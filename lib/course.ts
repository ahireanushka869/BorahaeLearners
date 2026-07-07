import { getLanguageByCode } from "./storage";

export type LessonExample = {
  label: string;
  value: string;
  meaning: string;
};

export type QuizQuestion = {
  prompt: string;
  choices: string[];
  answer: string;
  hint: string;
};

export type LessonStage = {
  id: string;
  step: string;
  week: number;
  day: number;
  unitTitle: string;
  skill: string;
  title: string;
  subtitle: string;
  xp: number;
  lessonTitle: string;
  lessonIntro: string;
  notes: string[];
  examples: LessonExample[];
  challengePrompt: string;
  choices: string[];
  answer: string;
  quizQuestions: QuizQuestion[];
};

export type CourseBlueprint = {
  hero: string;
  totalDays: number;
  stages: LessonStage[];
};

type CourseUnit = {
  category: "Letters" | "Grammar" | "Words" | "Phrases" | "Sentences" | "Conversation";
  title: string;
  goal: string;
  rule: string;
  examples: LessonExample[];
};

const daySkills = [
  "Learn",
  "Recognize",
  "Meaning",
  "Use it",
  "Build",
  "Speak",
  "Review",
];

const koreanUnits: CourseUnit[] = [
  {
    category: "Letters",
    title: "Basic consonants 1",
    goal: "recognize the first Korean consonants",
    rule: "Hangul consonants carry the starting sound of a syllable block.",
    examples: [
      { label: "ㄱ", value: "g / k", meaning: "soft g at the start, k-like at the end" },
      { label: "ㄴ", value: "n", meaning: "n sound" },
      { label: "ㅁ", value: "m", meaning: "m sound" },
    ],
  },
  {
    category: "Letters",
    title: "Basic consonants 2",
    goal: "add more common Korean consonants",
    rule: "Some consonants sound softer at the start and sharper at the end.",
    examples: [
      { label: "ㄷ", value: "d / t", meaning: "soft d or final t sound" },
      { label: "ㅂ", value: "b / p", meaning: "soft b or final p sound" },
      { label: "ㅅ", value: "s", meaning: "s sound" },
    ],
  },
  {
    category: "Letters",
    title: "Basic vowels 1",
    goal: "read the first vowel shapes",
    rule: "Korean vowels have clear mouth positions and combine with consonants.",
    examples: [
      { label: "ㅏ", value: "a", meaning: "open a sound" },
      { label: "ㅓ", value: "eo", meaning: "back eo sound" },
      { label: "ㅗ", value: "o", meaning: "rounded o sound" },
    ],
  },
  {
    category: "Letters",
    title: "Basic vowels 2",
    goal: "complete the starter vowel set",
    rule: "Vowels may sit beside or below the first consonant in a block.",
    examples: [
      { label: "ㅜ", value: "u", meaning: "rounded u sound" },
      { label: "ㅡ", value: "eu", meaning: "flat eu sound" },
      { label: "ㅣ", value: "i", meaning: "clear i sound" },
    ],
  },
  {
    category: "Letters",
    title: "Syllable blocks",
    goal: "combine letters into readable blocks",
    rule: "Read Korean blocks as consonant plus vowel, then final consonant if present.",
    examples: [
      { label: "가", value: "ga", meaning: "ㄱ + ㅏ" },
      { label: "나", value: "na", meaning: "ㄴ + ㅏ" },
      { label: "무", value: "mu", meaning: "ㅁ + ㅜ" },
    ],
  },
  {
    category: "Letters",
    title: "Final consonants",
    goal: "notice final sounds at the bottom of blocks",
    rule: "A final consonant, called batchim, closes the syllable sound.",
    examples: [
      { label: "산", value: "san", meaning: "mountain; ㄴ closes the block" },
      { label: "집", value: "jip", meaning: "home; ㅂ closes the block" },
      { label: "밥", value: "bap", meaning: "rice or meal; final ㅂ sounds p-like" },
    ],
  },
  {
    category: "Grammar",
    title: "Nouns",
    goal: "understand nouns as people, places, and things",
    rule: "Korean nouns do not change for singular and plural in most beginner sentences.",
    examples: [
      { label: "사람", value: "saram", meaning: "person" },
      { label: "학교", value: "hakgyo", meaning: "school" },
      { label: "책", value: "chaek", meaning: "book" },
    ],
  },
  {
    category: "Grammar",
    title: "Pronouns",
    goal: "refer to yourself and others politely",
    rule: "Korean often drops pronouns when the meaning is already clear.",
    examples: [
      { label: "저", value: "jeo", meaning: "I / me, polite" },
      { label: "나", value: "na", meaning: "I / me, casual" },
      { label: "우리", value: "uri", meaning: "we / our" },
    ],
  },
  {
    category: "Grammar",
    title: "Topic marker 은 / 는",
    goal: "say what the sentence is about",
    rule: "은 / 는 marks the topic, like 'as for' something.",
    examples: [
      { label: "저는", value: "jeoneun", meaning: "as for me" },
      { label: "오늘은", value: "oneureun", meaning: "as for today" },
      { label: "학교는", value: "hakgyoneun", meaning: "as for school" },
    ],
  },
  {
    category: "Grammar",
    title: "Subject marker 이 / 가",
    goal: "show who or what performs the action",
    rule: "이 / 가 marks the subject and often highlights new information.",
    examples: [
      { label: "비가 와요", value: "biga wayo", meaning: "it rains" },
      { label: "친구가 와요", value: "chinguga wayo", meaning: "a friend comes" },
      { label: "책이 있어요", value: "chaegi isseoyo", meaning: "there is a book" },
    ],
  },
  {
    category: "Grammar",
    title: "Object marker 을 / 를",
    goal: "connect an action to the thing receiving it",
    rule: "을 / 를 marks the object of an action verb.",
    examples: [
      { label: "책을 읽어요", value: "chaegeul ilgeoyo", meaning: "read a book" },
      { label: "물을 마셔요", value: "mureul masyeoyo", meaning: "drink water" },
      { label: "영화를 봐요", value: "yeonghwareul bwayo", meaning: "watch a movie" },
    ],
  },
  {
    category: "Grammar",
    title: "Verbs",
    goal: "use action words in polite present tense",
    rule: "Many beginner verbs end with 요 in polite present speech.",
    examples: [
      { label: "가요", value: "gayo", meaning: "go" },
      { label: "먹어요", value: "meogeoyo", meaning: "eat" },
      { label: "봐요", value: "bwayo", meaning: "see / watch" },
    ],
  },
  {
    category: "Grammar",
    title: "Adjectives",
    goal: "describe nouns with Korean descriptive verbs",
    rule: "Korean adjectives behave like descriptive verbs and can end sentences.",
    examples: [
      { label: "좋아요", value: "joayo", meaning: "is good" },
      { label: "커요", value: "keoyo", meaning: "is big" },
      { label: "작아요", value: "jagayo", meaning: "is small" },
    ],
  },
  {
    category: "Grammar",
    title: "Adverbs",
    goal: "describe how an action happens",
    rule: "Adverbs usually come before the verb they describe.",
    examples: [
      { label: "빨리 가요", value: "ppalli gayo", meaning: "go quickly" },
      { label: "천천히 말해요", value: "cheoncheonhi malhaeyo", meaning: "speak slowly" },
      { label: "잘 해요", value: "jal haeyo", meaning: "do well" },
    ],
  },
  {
    category: "Grammar",
    title: "Location marker 에",
    goal: "say where or when something happens",
    rule: "에 marks many places and time points.",
    examples: [
      { label: "학교에 가요", value: "hakgyoe gayo", meaning: "go to school" },
      { label: "집에 있어요", value: "jibe isseoyo", meaning: "am at home" },
      { label: "세 시에 만나요", value: "se sie mannayo", meaning: "meet at three o'clock" },
    ],
  },
  {
    category: "Grammar",
    title: "Negation",
    goal: "make simple negative sentences",
    rule: "안 before a verb often makes the sentence negative.",
    examples: [
      { label: "안 가요", value: "an gayo", meaning: "do not go" },
      { label: "안 먹어요", value: "an meogeoyo", meaning: "do not eat" },
      { label: "없어요", value: "eopseoyo", meaning: "there is not / do not have" },
    ],
  },
  {
    category: "Grammar",
    title: "Questions",
    goal: "ask simple what, who, and where questions",
    rule: "Question words sit where the answer would appear.",
    examples: [
      { label: "뭐예요?", value: "mwoyeyo?", meaning: "what is it?" },
      { label: "누구예요?", value: "nuguyeyo?", meaning: "who is it?" },
      { label: "어디예요?", value: "eodiyeyo?", meaning: "where is it?" },
    ],
  },
  {
    category: "Grammar",
    title: "Past tense",
    goal: "talk about completed actions",
    rule: "았 / 었 often marks past tense in polite speech.",
    examples: [
      { label: "갔어요", value: "gasseoyo", meaning: "went" },
      { label: "먹었어요", value: "meogeosseoyo", meaning: "ate" },
      { label: "봤어요", value: "bwasseoyo", meaning: "saw / watched" },
    ],
  },
  {
    category: "Grammar",
    title: "Future plans",
    goal: "say what you will do",
    rule: "Verb stem plus ㄹ / 을 거예요 can express a future plan.",
    examples: [
      { label: "갈 거예요", value: "gal geoyeyo", meaning: "will go" },
      { label: "공부할 거예요", value: "gongbuhal geoyeyo", meaning: "will study" },
      { label: "만날 거예요", value: "mannal geoyeyo", meaning: "will meet" },
    ],
  },
  {
    category: "Words",
    title: "Greetings and polite words",
    goal: "connect common words to their meanings",
    rule: "Learn high-frequency words as sound plus meaning, not spelling alone.",
    examples: [
      { label: "안녕하세요", value: "annyeonghaseyo", meaning: "hello" },
      { label: "감사합니다", value: "gamsahamnida", meaning: "thank you" },
      { label: "죄송합니다", value: "joesonghamnida", meaning: "sorry" },
    ],
  },
  {
    category: "Words",
    title: "People words",
    goal: "remember words for people and roles",
    rule: "Pair each noun with a real image or person.",
    examples: [
      { label: "학생", value: "haksaeng", meaning: "student" },
      { label: "선생님", value: "seonsaengnim", meaning: "teacher" },
      { label: "친구", value: "chingu", meaning: "friend" },
    ],
  },
  {
    category: "Words",
    title: "Family words",
    goal: "name close family members",
    rule: "Family words can change by speaker, so start with common beginner forms.",
    examples: [
      { label: "엄마", value: "eomma", meaning: "mom" },
      { label: "아빠", value: "appa", meaning: "dad" },
      { label: "동생", value: "dongsaeng", meaning: "younger sibling" },
    ],
  },
  {
    category: "Words",
    title: "Place words",
    goal: "recognize everyday locations",
    rule: "Place nouns become useful quickly with 에 and 가요.",
    examples: [
      { label: "집", value: "jip", meaning: "home" },
      { label: "학교", value: "hakgyo", meaning: "school" },
      { label: "역", value: "yeok", meaning: "station" },
    ],
  },
  {
    category: "Words",
    title: "Food and drinks",
    goal: "learn useful eating and drinking words",
    rule: "Food nouns pair well with 먹어요, 마셔요, and 주세요.",
    examples: [
      { label: "물", value: "mul", meaning: "water" },
      { label: "밥", value: "bap", meaning: "rice / meal" },
      { label: "커피", value: "keopi", meaning: "coffee" },
    ],
  },
  {
    category: "Words",
    title: "Time words",
    goal: "say when something happens",
    rule: "Time words make tense and routine sentences clearer.",
    examples: [
      { label: "오늘", value: "oneul", meaning: "today" },
      { label: "내일", value: "naeil", meaning: "tomorrow" },
      { label: "어제", value: "eoje", meaning: "yesterday" },
    ],
  },
  {
    category: "Words",
    title: "Number words",
    goal: "count small everyday sets",
    rule: "Practice numbers aloud with rhythm.",
    examples: [
      { label: "하나", value: "hana", meaning: "one" },
      { label: "둘", value: "dul", meaning: "two" },
      { label: "셋", value: "set", meaning: "three" },
    ],
  },
  {
    category: "Words",
    title: "Weather words",
    goal: "describe the day outside",
    rule: "Weather words often form complete short sentences.",
    examples: [
      { label: "비", value: "bi", meaning: "rain" },
      { label: "눈", value: "nun", meaning: "snow" },
      { label: "날씨", value: "nalssi", meaning: "weather" },
    ],
  },
  {
    category: "Words",
    title: "Feeling words",
    goal: "name simple emotions and conditions",
    rule: "Feeling words help you answer how you are.",
    examples: [
      { label: "기뻐요", value: "gippeoyo", meaning: "happy" },
      { label: "슬퍼요", value: "seulpeoyo", meaning: "sad" },
      { label: "피곤해요", value: "pigonhaeyo", meaning: "tired" },
    ],
  },
  {
    category: "Words",
    title: "Travel words",
    goal: "understand basic movement and direction words",
    rule: "Travel words become phrases with where and please.",
    examples: [
      { label: "왼쪽", value: "oenjjok", meaning: "left" },
      { label: "오른쪽", value: "oreunjjok", meaning: "right" },
      { label: "여기", value: "yeogi", meaning: "here" },
    ],
  },
  {
    category: "Phrases",
    title: "Greeting phrases",
    goal: "use whole polite chunks naturally",
    rule: "Phrases are remembered faster when practiced with tone.",
    examples: [
      { label: "안녕하세요", value: "annyeonghaseyo", meaning: "hello" },
      { label: "잘 지내요?", value: "jal jinaeyo?", meaning: "how are you?" },
      { label: "또 봐요", value: "tto bwayo", meaning: "see you again" },
    ],
  },
  {
    category: "Phrases",
    title: "Self-introduction phrases",
    goal: "introduce your name and role",
    rule: "저는 + noun/name + 이에요/예요 makes a basic introduction.",
    examples: [
      { label: "저는 학생이에요", value: "jeoneun haksaengieyo", meaning: "I am a student" },
      { label: "저는 민지예요", value: "jeoneun Minjiyeyo", meaning: "I am Minji" },
      { label: "한국어를 배워요", value: "hangugeoreul baewoyo", meaning: "I learn Korean" },
    ],
  },
  {
    category: "Phrases",
    title: "Request phrases",
    goal: "ask politely for help or items",
    rule: "주세요 means please give or please do for me.",
    examples: [
      { label: "물 주세요", value: "mul juseyo", meaning: "water, please" },
      { label: "도와주세요", value: "dowajuseyo", meaning: "please help me" },
      { label: "천천히 말해주세요", value: "cheoncheonhi malhaejuseyo", meaning: "please speak slowly" },
    ],
  },
  {
    category: "Phrases",
    title: "Shopping phrases",
    goal: "ask price and choose an item",
    rule: "이거 means this thing and works well in shopping phrases.",
    examples: [
      { label: "얼마예요?", value: "eolmayeyo?", meaning: "how much is it?" },
      { label: "이거 주세요", value: "igeo juseyo", meaning: "this one, please" },
      { label: "비싸요", value: "bissayo", meaning: "it is expensive" },
    ],
  },
  {
    category: "Phrases",
    title: "Direction phrases",
    goal: "ask where things are",
    rule: "어디예요 asks where something is.",
    examples: [
      { label: "역이 어디예요?", value: "yeogi eodiyeyo?", meaning: "where is the station?" },
      { label: "왼쪽이에요", value: "oenjjogieyo", meaning: "it is on the left" },
      { label: "오른쪽이에요", value: "oreunjjogieyo", meaning: "it is on the right" },
    ],
  },
  {
    category: "Phrases",
    title: "Daily routine phrases",
    goal: "talk about common daily actions",
    rule: "Time phrase plus action creates a useful routine phrase.",
    examples: [
      { label: "아침에 공부해요", value: "achime gongbuhaeyo", meaning: "I study in the morning" },
      { label: "밤에 자요", value: "bame jayo", meaning: "I sleep at night" },
      { label: "학교에 가요", value: "hakgyoe gayo", meaning: "I go to school" },
    ],
  },
  {
    category: "Phrases",
    title: "Like and dislike phrases",
    goal: "share preferences",
    rule: "Noun + 을/를 좋아해요 means I like that noun.",
    examples: [
      { label: "커피를 좋아해요", value: "keopireul joahaeyo", meaning: "I like coffee" },
      { label: "비를 싫어해요", value: "bireul silheohaeyo", meaning: "I dislike rain" },
      { label: "음악을 좋아해요", value: "eumageul joahaeyo", meaning: "I like music" },
    ],
  },
  {
    category: "Phrases",
    title: "Health phrases",
    goal: "say how your body feels",
    rule: "Short health phrases are practical and should stay polite.",
    examples: [
      { label: "아파요", value: "apayo", meaning: "I am sick / it hurts" },
      { label: "괜찮아요", value: "gwaenchanayo", meaning: "I am okay" },
      { label: "피곤해요", value: "pigonhaeyo", meaning: "I am tired" },
    ],
  },
  {
    category: "Sentences",
    title: "Basic sentence order",
    goal: "make Korean sentences in subject-object-verb order",
    rule: "A common Korean order is subject + object + verb.",
    examples: [
      { label: "저는 물을 마셔요", value: "jeoneun mureul masyeoyo", meaning: "I drink water" },
      { label: "저는 책을 읽어요", value: "jeoneun chaegeul ilgeoyo", meaning: "I read a book" },
      { label: "친구가 영화를 봐요", value: "chinguga yeonghwareul bwayo", meaning: "my friend watches a movie" },
    ],
  },
  {
    category: "Sentences",
    title: "Noun sentence with 이에요",
    goal: "say what something or someone is",
    rule: "Noun + 이에요/예요 means is/am/are.",
    examples: [
      { label: "저는 학생이에요", value: "jeoneun haksaengieyo", meaning: "I am a student" },
      { label: "이거는 책이에요", value: "igeoneun chaegieyo", meaning: "this is a book" },
      { label: "여기는 학교예요", value: "yeogineun hakgyoyeyo", meaning: "this place is a school" },
    ],
  },
  {
    category: "Sentences",
    title: "Action sentences",
    goal: "make complete action sentences",
    rule: "Use object marker 을/를 before action verbs when needed.",
    examples: [
      { label: "저는 밥을 먹어요", value: "jeoneun babeul meogeoyo", meaning: "I eat rice/a meal" },
      { label: "친구가 커피를 마셔요", value: "chinguga keopireul masyeoyo", meaning: "a friend drinks coffee" },
      { label: "학생이 한국어를 배워요", value: "haksaengi hangugeoreul baewoyo", meaning: "a student learns Korean" },
    ],
  },
  {
    category: "Sentences",
    title: "Descriptive sentences",
    goal: "describe things with adjectives",
    rule: "Korean descriptive words can finish a sentence directly.",
    examples: [
      { label: "책이 좋아요", value: "chaegi joayo", meaning: "the book is good" },
      { label: "집이 커요", value: "jibi keoyo", meaning: "the house is big" },
      { label: "커피가 뜨거워요", value: "keopiga tteugeowoyo", meaning: "the coffee is hot" },
    ],
  },
  {
    category: "Sentences",
    title: "Negative sentences",
    goal: "say what you do not do",
    rule: "Put 안 before many verbs to make a simple negative.",
    examples: [
      { label: "저는 안 가요", value: "jeoneun an gayo", meaning: "I do not go" },
      { label: "물을 안 마셔요", value: "mureul an masyeoyo", meaning: "I do not drink water" },
      { label: "시간이 없어요", value: "sigani eopseoyo", meaning: "I do not have time" },
    ],
  },
  {
    category: "Sentences",
    title: "Question sentences",
    goal: "turn sentence patterns into questions",
    rule: "A rising tone and question word can make a Korean question.",
    examples: [
      { label: "어디에 가요?", value: "eodie gayo?", meaning: "where are you going?" },
      { label: "뭐를 먹어요?", value: "mworeul meogeoyo?", meaning: "what do you eat?" },
      { label: "누구를 만나요?", value: "nugureul mannayo?", meaning: "who do you meet?" },
    ],
  },
  {
    category: "Sentences",
    title: "Past sentences",
    goal: "say what happened before now",
    rule: "Use past verb forms with time words like yesterday.",
    examples: [
      { label: "어제 학교에 갔어요", value: "eoje hakgyoe gasseoyo", meaning: "I went to school yesterday" },
      { label: "밥을 먹었어요", value: "babeul meogeosseoyo", meaning: "I ate a meal" },
      { label: "영화를 봤어요", value: "yeonghwareul bwasseoyo", meaning: "I watched a movie" },
    ],
  },
  {
    category: "Sentences",
    title: "Future sentences",
    goal: "say plans clearly",
    rule: "Future plan forms often pair with tomorrow or later.",
    examples: [
      { label: "내일 공부할 거예요", value: "naeil gongbuhal geoyeyo", meaning: "I will study tomorrow" },
      { label: "친구를 만날 거예요", value: "chingureul mannal geoyeyo", meaning: "I will meet a friend" },
      { label: "집에 갈 거예요", value: "jibe gal geoyeyo", meaning: "I will go home" },
    ],
  },
  {
    category: "Sentences",
    title: "Connected sentences",
    goal: "join ideas with and, but, and so",
    rule: "Connectors help two short ideas become one clearer message.",
    examples: [
      { label: "공부해요 그리고 자요", value: "gongbuhaeyo geurigo jayo", meaning: "I study and sleep" },
      { label: "가고 싶어요 하지만 바빠요", value: "gago sipeoyo hajiman bappayo", meaning: "I want to go but I am busy" },
      { label: "비가 와요 그래서 안 가요", value: "biga wayo geuraeseo an gayo", meaning: "it rains, so I do not go" },
    ],
  },
  {
    category: "Sentences",
    title: "Proper sentence practice",
    goal: "choose the right order, marker, and ending",
    rule: "A strong beginner sentence has a clear noun, marker, verb, and polite ending.",
    examples: [
      { label: "저는 한국어를 배워요", value: "jeoneun hangugeoreul baewoyo", meaning: "I learn Korean" },
      { label: "친구가 집에 있어요", value: "chinguga jibe isseoyo", meaning: "my friend is at home" },
      { label: "오늘은 날씨가 좋아요", value: "oneureun nalssiga joayo", meaning: "as for today, the weather is good" },
    ],
  },
  {
    category: "Conversation",
    title: "Mini conversation 1",
    goal: "combine greetings and introductions",
    rule: "Conversation starts with short, polite, reusable lines.",
    examples: [
      { label: "안녕하세요", value: "annyeonghaseyo", meaning: "hello" },
      { label: "저는 학생이에요", value: "jeoneun haksaengieyo", meaning: "I am a student" },
      { label: "만나서 반가워요", value: "mannaseo bangawoyo", meaning: "nice to meet you" },
    ],
  },
  {
    category: "Conversation",
    title: "Mini conversation 2",
    goal: "ask and answer simple questions",
    rule: "Short question-answer pairs build speaking confidence.",
    examples: [
      { label: "어디에 가요?", value: "eodie gayo?", meaning: "where are you going?" },
      { label: "학교에 가요", value: "hakgyoe gayo", meaning: "I go to school" },
      { label: "뭐를 먹어요?", value: "mworeul meogeoyo?", meaning: "what do you eat?" },
    ],
  },
  {
    category: "Conversation",
    title: "Mini conversation 3",
    goal: "handle requests and help",
    rule: "Polite request phrases should be short and direct.",
    examples: [
      { label: "도와주세요", value: "dowajuseyo", meaning: "please help me" },
      { label: "천천히 말해주세요", value: "cheoncheonhi malhaejuseyo", meaning: "please speak slowly" },
      { label: "괜찮아요", value: "gwaenchanayo", meaning: "it is okay" },
    ],
  },
  {
    category: "Conversation",
    title: "Mini conversation 4",
    goal: "talk about daily life",
    rule: "Daily-life conversations reuse time, place, and action sentences.",
    examples: [
      { label: "오늘 뭐 해요?", value: "oneul mwo haeyo?", meaning: "what are you doing today?" },
      { label: "공부해요", value: "gongbuhaeyo", meaning: "I study" },
      { label: "친구를 만나요", value: "chingureul mannayo", meaning: "I meet a friend" },
    ],
  },
  {
    category: "Conversation",
    title: "Beginner review",
    goal: "review letters, grammar, words, phrases, and sentences",
    rule: "Review weak spots before moving into the next level.",
    examples: [
      { label: "Letters", value: "Hangul", meaning: "read syllable blocks" },
      { label: "Grammar", value: "markers and verbs", meaning: "make sentence structure clear" },
      { label: "Sentences", value: "full meaning", meaning: "communicate complete thoughts" },
    ],
  },
];

const languageUnits: Record<string, CourseUnit[]> = {
  zh: [
    {
      category: "Letters",
      title: "Pinyin initials",
      goal: "recognize Chinese starting sounds before reading characters",
      rule: "Pinyin uses Roman letters to show Mandarin pronunciation.",
      examples: [
        { label: "b", value: "b", meaning: "unaspirated b-like starting sound" },
        { label: "p", value: "p", meaning: "aspirated p sound with a puff of air" },
        { label: "m", value: "m", meaning: "m starting sound" },
      ],
    },
    {
      category: "Letters",
      title: "Pinyin finals",
      goal: "read common Chinese vowel endings",
      rule: "A pinyin syllable usually combines an initial, final, and tone.",
      examples: [
        { label: "a", value: "a", meaning: "open a sound" },
        { label: "ai", value: "eye", meaning: "final as in love 爱 ai" },
        { label: "ao", value: "ow", meaning: "final as in good 好 hao" },
      ],
    },
    {
      category: "Letters",
      title: "Tones",
      goal: "hear how tone changes meaning",
      rule: "Mandarin tones are part of the word, not decoration.",
      examples: [
        { label: "mā", value: "high flat tone", meaning: "mother" },
        { label: "má", value: "rising tone", meaning: "hemp / numb" },
        { label: "mǎ", value: "falling-rising tone", meaning: "horse" },
      ],
    },
    {
      category: "Letters",
      title: "Core characters",
      goal: "connect characters to sound and meaning",
      rule: "Chinese characters represent meaning and are learned with pronunciation.",
      examples: [
        { label: "我", value: "wǒ", meaning: "I / me" },
        { label: "你", value: "nǐ", meaning: "you" },
        { label: "好", value: "hǎo", meaning: "good" },
      ],
    },
    {
      category: "Grammar",
      title: "Nouns",
      goal: "use simple Chinese people and thing words",
      rule: "Chinese nouns do not change form for singular or plural.",
      examples: [
        { label: "人", value: "rén", meaning: "person" },
        { label: "书", value: "shū", meaning: "book" },
        { label: "学校", value: "xuéxiào", meaning: "school" },
      ],
    },
    {
      category: "Grammar",
      title: "Verbs",
      goal: "use common action words without conjugation",
      rule: "Chinese verbs do not change by person or tense.",
      examples: [
        { label: "去", value: "qù", meaning: "go" },
        { label: "吃", value: "chī", meaning: "eat" },
        { label: "看", value: "kàn", meaning: "look / watch / read" },
      ],
    },
    {
      category: "Grammar",
      title: "Adjectives",
      goal: "describe people and things",
      rule: "Many Chinese adjectives can act like stative verbs.",
      examples: [
        { label: "好", value: "hǎo", meaning: "good" },
        { label: "大", value: "dà", meaning: "big" },
        { label: "小", value: "xiǎo", meaning: "small" },
      ],
    },
    {
      category: "Words",
      title: "Word meanings",
      goal: "learn useful beginner words with pinyin",
      rule: "Study character, pinyin, and meaning together.",
      examples: [
        { label: "水", value: "shuǐ", meaning: "water" },
        { label: "饭", value: "fàn", meaning: "rice / meal" },
        { label: "茶", value: "chá", meaning: "tea" },
      ],
    },
    {
      category: "Phrases",
      title: "Greeting phrases",
      goal: "use polite beginner Chinese phrases",
      rule: "Chinese phrases can be short and still complete.",
      examples: [
        { label: "你好", value: "nǐ hǎo", meaning: "hello" },
        { label: "谢谢", value: "xièxie", meaning: "thank you" },
        { label: "再见", value: "zàijiàn", meaning: "goodbye" },
      ],
    },
    {
      category: "Sentences",
      title: "Basic sentence order",
      goal: "make simple Chinese sentences",
      rule: "A common Chinese order is subject + verb + object.",
      examples: [
        { label: "我喝水", value: "wǒ hē shuǐ", meaning: "I drink water" },
        { label: "你看书", value: "nǐ kàn shū", meaning: "you read a book" },
        { label: "他去学校", value: "tā qù xuéxiào", meaning: "he goes to school" },
      ],
    },
  ],
  ja: [
    {
      category: "Letters",
      title: "Hiragana vowels",
      goal: "read the first Japanese hiragana",
      rule: "Hiragana is the main phonetic script for Japanese grammar and native words.",
      examples: [
        { label: "あ", value: "a", meaning: "a sound" },
        { label: "い", value: "i", meaning: "i sound" },
        { label: "う", value: "u", meaning: "u sound" },
      ],
    },
    {
      category: "Letters",
      title: "Hiragana k-line",
      goal: "combine consonant sounds with vowels",
      rule: "Most hiragana represent a full syllable-like sound.",
      examples: [
        { label: "か", value: "ka", meaning: "ka sound" },
        { label: "き", value: "ki", meaning: "ki sound" },
        { label: "く", value: "ku", meaning: "ku sound" },
      ],
    },
    {
      category: "Letters",
      title: "Katakana basics",
      goal: "recognize katakana used for loanwords",
      rule: "Katakana often writes foreign names, borrowed words, and emphasis.",
      examples: [
        { label: "ア", value: "a", meaning: "katakana a" },
        { label: "カ", value: "ka", meaning: "katakana ka" },
        { label: "コーヒー", value: "koohii", meaning: "coffee" },
      ],
    },
    {
      category: "Letters",
      title: "Starter kanji",
      goal: "connect kanji to meaning and reading",
      rule: "Kanji carry meaning and often have more than one reading.",
      examples: [
        { label: "人", value: "hito / jin", meaning: "person" },
        { label: "日", value: "hi / nichi", meaning: "day / sun" },
        { label: "本", value: "hon", meaning: "book / origin" },
      ],
    },
    {
      category: "Grammar",
      title: "Nouns",
      goal: "use simple Japanese nouns",
      rule: "Japanese nouns do not usually change for singular or plural.",
      examples: [
        { label: "学生", value: "gakusei", meaning: "student" },
        { label: "学校", value: "gakkou", meaning: "school" },
        { label: "水", value: "mizu", meaning: "water" },
      ],
    },
    {
      category: "Grammar",
      title: "Particles は and を",
      goal: "mark topic and object clearly",
      rule: "は marks the topic; を marks the object of an action.",
      examples: [
        { label: "私は", value: "watashi wa", meaning: "as for me" },
        { label: "水を", value: "mizu o", meaning: "water as object" },
        { label: "本を", value: "hon o", meaning: "book as object" },
      ],
    },
    {
      category: "Grammar",
      title: "Verbs",
      goal: "use polite Japanese action words",
      rule: "ます forms are polite and useful for beginners.",
      examples: [
        { label: "行きます", value: "ikimasu", meaning: "go" },
        { label: "食べます", value: "tabemasu", meaning: "eat" },
        { label: "見ます", value: "mimasu", meaning: "see / watch" },
      ],
    },
    {
      category: "Grammar",
      title: "Adjectives",
      goal: "describe nouns with common adjectives",
      rule: "Japanese has i-adjectives and na-adjectives.",
      examples: [
        { label: "いい", value: "ii", meaning: "good" },
        { label: "大きい", value: "ookii", meaning: "big" },
        { label: "小さい", value: "chiisai", meaning: "small" },
      ],
    },
    {
      category: "Phrases",
      title: "Greeting phrases",
      goal: "use essential Japanese greetings",
      rule: "Polite set phrases are best learned as whole chunks.",
      examples: [
        { label: "こんにちは", value: "konnichiwa", meaning: "hello" },
        { label: "ありがとう", value: "arigatou", meaning: "thank you" },
        { label: "さようなら", value: "sayounara", meaning: "goodbye" },
      ],
    },
    {
      category: "Sentences",
      title: "Basic sentence order",
      goal: "make simple Japanese sentences",
      rule: "Japanese often uses subject/topic + object + verb.",
      examples: [
        { label: "私は水を飲みます", value: "watashi wa mizu o nomimasu", meaning: "I drink water" },
        { label: "本を読みます", value: "hon o yomimasu", meaning: "I read a book" },
        { label: "学校に行きます", value: "gakkou ni ikimasu", meaning: "I go to school" },
      ],
    },
  ],
  th: [
    {
      category: "Letters",
      title: "Thai consonants 1",
      goal: "recognize the first Thai consonant letters",
      rule: "Thai consonants have class and sound; beginners start with shape and sound.",
      examples: [
        { label: "ก", value: "gaw gai", meaning: "g / k sound, chicken letter" },
        { label: "ข", value: "khaw khai", meaning: "kh sound, egg letter" },
        { label: "ค", value: "khaw khwai", meaning: "kh sound, buffalo letter" },
      ],
    },
    {
      category: "Letters",
      title: "Thai consonants 2",
      goal: "add more common Thai consonants",
      rule: "Many Thai consonants share sounds but differ by tone class.",
      examples: [
        { label: "จ", value: "jaw jaan", meaning: "j sound, plate letter" },
        { label: "ด", value: "daw dek", meaning: "d sound, child letter" },
        { label: "ต", value: "dtaw dtao", meaning: "dt sound, turtle letter" },
      ],
    },
    {
      category: "Letters",
      title: "Thai vowels",
      goal: "read beginner Thai vowel shapes",
      rule: "Thai vowels can appear before, after, above, or below consonants.",
      examples: [
        { label: "า", value: "aa", meaning: "long aa vowel" },
        { label: "ิ", value: "i", meaning: "short i vowel above consonant" },
        { label: "ู", value: "uu", meaning: "long uu vowel below consonant" },
      ],
    },
    {
      category: "Letters",
      title: "Thai tones",
      goal: "notice tones in Thai words",
      rule: "Thai meaning depends on tone, vowel length, and consonant class.",
      examples: [
        { label: "มา", value: "maa", meaning: "come" },
        { label: "หมา", value: "mǎa", meaning: "dog" },
        { label: "ม้า", value: "máa", meaning: "horse" },
      ],
    },
    {
      category: "Grammar",
      title: "Nouns",
      goal: "learn useful Thai nouns",
      rule: "Thai nouns do not change form for singular or plural.",
      examples: [
        { label: "คน", value: "khon", meaning: "person" },
        { label: "บ้าน", value: "baan", meaning: "home" },
        { label: "น้ำ", value: "naam", meaning: "water" },
      ],
    },
    {
      category: "Grammar",
      title: "Verbs",
      goal: "use simple Thai action words",
      rule: "Thai verbs do not conjugate by person.",
      examples: [
        { label: "ไป", value: "bpai", meaning: "go" },
        { label: "กิน", value: "gin", meaning: "eat" },
        { label: "ดู", value: "duu", meaning: "watch / look" },
      ],
    },
    {
      category: "Grammar",
      title: "Adjectives",
      goal: "describe people and things",
      rule: "Thai adjectives usually come after the noun.",
      examples: [
        { label: "ดี", value: "dii", meaning: "good" },
        { label: "ใหญ่", value: "yai", meaning: "big" },
        { label: "เล็ก", value: "lek", meaning: "small" },
      ],
    },
    {
      category: "Words",
      title: "Word meanings",
      goal: "connect Thai script, sound, and meaning",
      rule: "Study Thai words with script and romanization together.",
      examples: [
        { label: "ข้าว", value: "khaao", meaning: "rice / meal" },
        { label: "ชา", value: "chaa", meaning: "tea" },
        { label: "กาแฟ", value: "gaa-fae", meaning: "coffee" },
      ],
    },
    {
      category: "Phrases",
      title: "Greeting phrases",
      goal: "use polite Thai greetings",
      rule: "ครับ / ค่ะ adds politeness depending on speaker.",
      examples: [
        { label: "สวัสดี", value: "sawat-dii", meaning: "hello" },
        { label: "ขอบคุณ", value: "khop khun", meaning: "thank you" },
        { label: "ขอโทษ", value: "kho thot", meaning: "sorry" },
      ],
    },
    {
      category: "Sentences",
      title: "Basic sentence order",
      goal: "make simple Thai sentences",
      rule: "Thai often uses subject + verb + object order.",
      examples: [
        { label: "ฉันกินข้าว", value: "chan gin khaao", meaning: "I eat rice" },
        { label: "ฉันดื่มน้ำ", value: "chan duem naam", meaning: "I drink water" },
        { label: "เขาไปบ้าน", value: "khao bpai baan", meaning: "he/she goes home" },
      ],
    },
  ],
};

function rotateChoices(answer: string, choices: string[], seed: number) {
  const uniqueChoices = [answer, ...choices.filter((choice) => choice !== answer)].slice(0, 3);
  return uniqueChoices.map((_, index) => uniqueChoices[(index + seed) % uniqueChoices.length]);
}

function getDailyFocus(unit: CourseUnit, skill: string) {
  if (unit.category === "Letters") {
    return `${skill.toLowerCase()} the letter sounds and read them inside blocks`;
  }

  if (unit.category === "Grammar") {
    return `${skill.toLowerCase()} the grammar rule and use it in a tiny sentence`;
  }

  if (unit.category === "Words") {
    return `${skill.toLowerCase()} each word, pronunciation, and meaning`;
  }

  if (unit.category === "Phrases") {
    return `${skill.toLowerCase()} full phrases as reusable conversation chunks`;
  }

  if (unit.category === "Sentences") {
    return `${skill.toLowerCase()} proper sentence order and endings`;
  }

  return `${skill.toLowerCase()} a short conversation using this unit`;
}

function buildQuizQuestions(unit: CourseUnit, skill: string, dayIndex: number): QuizQuestion[] {
  const [first, second, third] = unit.examples;
  const focus = getDailyFocus(unit, skill);

  return [
    {
      prompt: `What does ${first.label} mean in today's lesson?`,
      choices: rotateChoices(first.meaning, [second.meaning, third.meaning], dayIndex),
      answer: first.meaning,
      hint: `Check the example card for ${first.label}.`,
    },
    {
      prompt: `Choose the pronunciation for ${second.label}.`,
      choices: rotateChoices(second.value, [first.value, third.value], dayIndex + 1),
      answer: second.value,
      hint: `Pronunciation is shown under ${second.label}.`,
    },
    {
      prompt: `Which rule belongs to ${unit.title}?`,
      choices: rotateChoices(unit.rule, [focus, `Only memorize ${third.label} and skip usage`], dayIndex + 2),
      answer: unit.rule,
      hint: "The rule is the first power note.",
    },
    {
      prompt: `What should you practice today?`,
      choices: rotateChoices(focus, [unit.goal, "Random advanced sentences"], dayIndex + 3),
      answer: focus,
      hint: "Today's focus appears in the lesson introduction.",
    },
  ];
}

function createStage(unit: CourseUnit, index: number): LessonStage {
  const week = Math.floor(index / 7) + 1;
  const day = (index % 7) + 1;
  const skill = daySkills[day - 1];
  const focus = getDailyFocus(unit, skill);
  const quizQuestions = buildQuizQuestions(unit, skill, index);

  return {
    id: `day-${index + 1}`,
    step: `Day ${index + 1}`,
    week,
    day,
    unitTitle: `${unit.category} · Week ${week}`,
    skill,
    title: `${unit.title}: ${skill}`,
    subtitle: `Day ${day}: ${focus}.`,
    xp: 10 + (day % 4) * 5,
    lessonTitle: `${unit.title} - ${skill}`,
    lessonIntro: `Today you will ${focus}. This lesson belongs to the ${unit.category.toLowerCase()} section, so the quiz checks only what you study here.`,
    notes: [
      unit.rule,
      `Goal: ${unit.goal}.`,
      "Tap each example card, say it aloud, then answer the quiz from this exact content.",
    ],
    examples: unit.examples,
    challengePrompt: quizQuestions[0].prompt,
    choices: quizQuestions[0].choices,
    answer: quizQuestions[0].answer,
    quizQuestions,
  };
}

function createYearCourse(units: CourseUnit[], languageName: string): CourseBlueprint {
  const stages = Array.from({ length: 364 }, (_, index) => {
    const unit = units[Math.floor(index / 7) % units.length];
    return createStage(unit, index);
  });

  const finalUnit: CourseUnit = {
    category: "Conversation",
    title: "Yearly mastery checkpoint",
    goal: `review your complete ${languageName} beginner path`,
    rule: "A complete beginner path moves from letters to grammar, words, phrases, sentences, and conversation.",
    examples: [
      { label: "Letters", value: "sound and script", meaning: "read the writing system" },
      { label: "Grammar", value: "word roles and rules", meaning: "build structure" },
      { label: "Sentences", value: "complete thoughts", meaning: "communicate clearly" },
    ],
  };

  return {
    hero: `A full 1-year ${languageName} path: letters first, then grammar, words and meanings, phrases, proper sentences, and lesson-based quizzes.`,
    totalDays: 365,
    stages: [...stages, createStage(finalUnit, 364)],
  };
}

function createGermanUnits(): CourseUnit[] {
  return [
    {
      category: "Letters",
      title: "German alphabet sounds",
      goal: "read German letters with their common beginner sounds",
      rule: "German uses the Latin alphabet, but some letters are pronounced differently from English.",
      examples: [
        { label: "a", value: "ah", meaning: "a sound as in Vater" },
        { label: "e", value: "eh", meaning: "e sound as in gehen" },
        { label: "i", value: "ee", meaning: "i sound as in ich" },
      ],
    },
    {
      category: "Letters",
      title: "Umlauts and ß",
      goal: "recognize special German letters",
      rule: "Ä, Ö, Ü, and ß change pronunciation and meaning.",
      examples: [
        { label: "ä", value: "eh", meaning: "umlaut a sound" },
        { label: "ö", value: "oe", meaning: "rounded front vowel" },
        { label: "ß", value: "ss", meaning: "sharp s sound" },
      ],
    },
    {
      category: "Grammar",
      title: "Nouns and gender",
      goal: "learn nouns with der, die, and das",
      rule: "German nouns have grammatical gender and are capitalized.",
      examples: [
        { label: "der Mann", value: "dehr man", meaning: "the man" },
        { label: "die Frau", value: "dee frow", meaning: "the woman" },
        { label: "das Buch", value: "dahs bookh", meaning: "the book" },
      ],
    },
    {
      category: "Grammar",
      title: "Verbs",
      goal: "use common German action words",
      rule: "German verbs change endings by subject.",
      examples: [
        { label: "gehen", value: "GAY-en", meaning: "to go" },
        { label: "essen", value: "ESS-en", meaning: "to eat" },
        { label: "sehen", value: "ZAY-en", meaning: "to see" },
      ],
    },
    {
      category: "Grammar",
      title: "Adjectives",
      goal: "describe people and things",
      rule: "German adjectives can change ending before nouns.",
      examples: [
        { label: "gut", value: "goot", meaning: "good" },
        { label: "groß", value: "grohs", meaning: "big" },
        { label: "klein", value: "kline", meaning: "small" },
      ],
    },
    {
      category: "Words",
      title: "Word meanings",
      goal: "learn essential German words with meaning",
      rule: "Study German nouns with their article from the start.",
      examples: [
        { label: "Wasser", value: "VAH-ser", meaning: "water" },
        { label: "Brot", value: "broht", meaning: "bread" },
        { label: "Schule", value: "SHOO-luh", meaning: "school" },
      ],
    },
    {
      category: "Phrases",
      title: "Greeting phrases",
      goal: "use everyday German phrases",
      rule: "German has casual and polite greeting choices.",
      examples: [
        { label: "Hallo", value: "HAH-loh", meaning: "hello" },
        { label: "Danke", value: "DAHN-kuh", meaning: "thank you" },
        { label: "Tschüss", value: "chooss", meaning: "bye" },
      ],
    },
    {
      category: "Sentences",
      title: "Basic sentence order",
      goal: "make simple German sentences",
      rule: "In a normal German statement, the conjugated verb usually comes second.",
      examples: [
        { label: "Ich trinke Wasser", value: "ikh TRIN-kuh VAH-ser", meaning: "I drink water" },
        { label: "Ich lese ein Buch", value: "ikh LAY-zuh ine bookh", meaning: "I read a book" },
        { label: "Er geht zur Schule", value: "air gayt tsoor SHOO-luh", meaning: "he goes to school" },
      ],
    },
  ];
}

function createFrenchUnits(): CourseUnit[] {
  return [
    {
      category: "Letters",
      title: "French alphabet sounds",
      goal: "read French letters with beginner pronunciation",
      rule: "French spelling uses many silent final letters.",
      examples: [
        { label: "a", value: "ah", meaning: "a sound" },
        { label: "e", value: "uh / eh", meaning: "variable e sound" },
        { label: "u", value: "front rounded u", meaning: "French u sound" },
      ],
    },
    {
      category: "Letters",
      title: "Accents and ç",
      goal: "recognize common French accent marks",
      rule: "Accent marks can change pronunciation or distinguish words.",
      examples: [
        { label: "é", value: "ay", meaning: "closed e sound" },
        { label: "è", value: "eh", meaning: "open e sound" },
        { label: "ç", value: "s", meaning: "soft c sound" },
      ],
    },
    {
      category: "Grammar",
      title: "Nouns and gender",
      goal: "learn nouns with le and la",
      rule: "French nouns are masculine or feminine.",
      examples: [
        { label: "le livre", value: "luh leevr", meaning: "the book" },
        { label: "la maison", value: "lah meh-zon", meaning: "the house" },
        { label: "l'école", value: "lay-kol", meaning: "the school" },
      ],
    },
    {
      category: "Grammar",
      title: "Verbs",
      goal: "use common French action words",
      rule: "French verbs change endings by subject.",
      examples: [
        { label: "aller", value: "ah-lay", meaning: "to go" },
        { label: "manger", value: "mahn-zhay", meaning: "to eat" },
        { label: "voir", value: "vwahr", meaning: "to see" },
      ],
    },
    {
      category: "Grammar",
      title: "Adjectives",
      goal: "describe nouns in French",
      rule: "French adjectives often agree with noun gender and number.",
      examples: [
        { label: "bon", value: "bohn", meaning: "good" },
        { label: "grand", value: "grahn", meaning: "big / tall" },
        { label: "petit", value: "puh-tee", meaning: "small" },
      ],
    },
    {
      category: "Words",
      title: "Word meanings",
      goal: "learn useful French words with meaning",
      rule: "Learn French words with article, pronunciation, and meaning.",
      examples: [
        { label: "eau", value: "oh", meaning: "water" },
        { label: "pain", value: "pan", meaning: "bread" },
        { label: "ami", value: "ah-mee", meaning: "friend" },
      ],
    },
    {
      category: "Phrases",
      title: "Greeting phrases",
      goal: "use everyday French phrases",
      rule: "French greetings change by formality and time of day.",
      examples: [
        { label: "Bonjour", value: "bohn-zhoor", meaning: "hello / good day" },
        { label: "Merci", value: "mehr-see", meaning: "thank you" },
        { label: "Au revoir", value: "oh ruh-vwahr", meaning: "goodbye" },
      ],
    },
    {
      category: "Sentences",
      title: "Basic sentence order",
      goal: "make simple French sentences",
      rule: "French usually uses subject + verb + object order.",
      examples: [
        { label: "Je bois de l'eau", value: "zhuh bwa duh loh", meaning: "I drink water" },
        { label: "Je lis un livre", value: "zhuh lee un leevr", meaning: "I read a book" },
        { label: "Il va à l'école", value: "eel vah ah lay-kol", meaning: "he goes to school" },
      ],
    },
  ];
}

function createSpanishUnits(): CourseUnit[] {
  return [
    {
      category: "Letters",
      title: "Spanish alphabet sounds",
      goal: "read Spanish letters with consistent pronunciation",
      rule: "Spanish spelling is more phonetic than English.",
      examples: [
        { label: "a", value: "ah", meaning: "open a sound" },
        { label: "e", value: "eh", meaning: "e sound" },
        { label: "i", value: "ee", meaning: "i sound" },
      ],
    },
    {
      category: "Letters",
      title: "Ñ and accent marks",
      goal: "recognize Spanish special spelling signs",
      rule: "Ñ is its own letter, and accent marks show stress or distinguish words.",
      examples: [
        { label: "ñ", value: "ny", meaning: "ny sound as in español" },
        { label: "á", value: "stressed a", meaning: "accented a" },
        { label: "ll", value: "y", meaning: "often y sound in many accents" },
      ],
    },
    {
      category: "Grammar",
      title: "Nouns and gender",
      goal: "learn nouns with el and la",
      rule: "Spanish nouns are usually masculine or feminine.",
      examples: [
        { label: "el libro", value: "el LEE-bro", meaning: "the book" },
        { label: "la casa", value: "lah KAH-sah", meaning: "the house" },
        { label: "la escuela", value: "lah es-KWEH-lah", meaning: "the school" },
      ],
    },
    {
      category: "Grammar",
      title: "Verbs",
      goal: "use common Spanish action words",
      rule: "Spanish verbs change endings by subject and tense.",
      examples: [
        { label: "ir", value: "eer", meaning: "to go" },
        { label: "comer", value: "koh-MEHR", meaning: "to eat" },
        { label: "ver", value: "behr", meaning: "to see" },
      ],
    },
    {
      category: "Grammar",
      title: "Adjectives",
      goal: "describe nouns in Spanish",
      rule: "Spanish adjectives often agree with noun gender and number.",
      examples: [
        { label: "bueno", value: "BWEH-noh", meaning: "good" },
        { label: "grande", value: "GRAHN-deh", meaning: "big" },
        { label: "pequeño", value: "peh-KEH-nyoh", meaning: "small" },
      ],
    },
    {
      category: "Words",
      title: "Word meanings",
      goal: "learn useful Spanish words with meaning",
      rule: "Pair every Spanish word with pronunciation and meaning.",
      examples: [
        { label: "agua", value: "AH-gwah", meaning: "water" },
        { label: "pan", value: "pahn", meaning: "bread" },
        { label: "amigo", value: "ah-MEE-goh", meaning: "friend" },
      ],
    },
    {
      category: "Phrases",
      title: "Greeting phrases",
      goal: "use everyday Spanish phrases",
      rule: "Spanish greetings can be casual or polite depending on context.",
      examples: [
        { label: "Hola", value: "OH-lah", meaning: "hello" },
        { label: "Gracias", value: "GRAH-syahs", meaning: "thank you" },
        { label: "Adiós", value: "ah-DYOHS", meaning: "goodbye" },
      ],
    },
    {
      category: "Sentences",
      title: "Basic sentence order",
      goal: "make simple Spanish sentences",
      rule: "Spanish commonly uses subject + verb + object, but subject pronouns can be dropped.",
      examples: [
        { label: "Yo bebo agua", value: "yoh BEH-boh AH-gwah", meaning: "I drink water" },
        { label: "Leo un libro", value: "LEH-oh oon LEE-bro", meaning: "I read a book" },
        { label: "Él va a la escuela", value: "el bah ah lah es-KWEH-lah", meaning: "he goes to school" },
      ],
    },
  ];
}

function createFallbackUnits(languageName: string): CourseUnit[] {
  return [
    {
      category: "Letters",
      title: "Letters and sounds",
      goal: `learn the first ${languageName} sounds and writing patterns`,
      rule: `Start ${languageName} by connecting written form, sound, and meaning.`,
      examples: [
        { label: "Sound 1", value: languageName, meaning: "first beginner sound" },
        { label: "Sound 2", value: languageName, meaning: "second beginner sound" },
        { label: "Sound 3", value: languageName, meaning: "third beginner sound" },
      ],
    },
    {
      category: "Grammar",
      title: "Nouns, verbs, and adjectives",
      goal: `learn basic ${languageName} word roles`,
      rule: "Nouns name things, verbs show actions, and adjectives describe.",
      examples: [
        { label: "Noun", value: languageName, meaning: "person, place, or thing" },
        { label: "Verb", value: languageName, meaning: "action word" },
        { label: "Adjective", value: languageName, meaning: "describing word" },
      ],
    },
    {
      category: "Sentences",
      title: "Proper sentences",
      goal: `build clear beginner ${languageName} sentences`,
      rule: "A proper sentence needs clear word order and a complete meaning.",
      examples: [
        { label: "I drink water", value: languageName, meaning: "simple action sentence" },
        { label: "I read a book", value: languageName, meaning: "object sentence" },
        { label: "The house is big", value: languageName, meaning: "descriptive sentence" },
      ],
    },
  ];
}

function getUnitsForLanguage(languageCode: string, languageName: string) {
  if (languageCode === "de") {
    return createGermanUnits();
  }

  if (languageCode === "fr") {
    return createFrenchUnits();
  }

  if (languageCode === "es") {
    return createSpanishUnits();
  }

  return languageUnits[languageCode] ?? createFallbackUnits(languageName);
}

const koreanCourse = createYearCourse(koreanUnits, "Korean");

export function getCourse(languageCode?: string | string[]) {
  const language = getLanguageByCode(languageCode);
  return language.code === "ko"
    ? koreanCourse
    : createYearCourse(getUnitsForLanguage(language.code, language.name), language.name);
}

export function getLessonStage(languageCode?: string | string[], stageId?: string | string[]) {
  const course = getCourse(languageCode);
  const id = Array.isArray(stageId) ? stageId[0] : stageId;
  return course.stages.find((stage) => stage.id === id) ?? course.stages[0];
}
