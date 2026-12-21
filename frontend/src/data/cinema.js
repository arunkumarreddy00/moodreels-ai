// The Telugu lines are original reaction captions, separate from the source video.
// The six Dec 2026 view counts below are rounded down from public YouTube listings.
// They are a dated editorial selection, not a real-time chart.
const picks = [
  // YouTube id, playlist, title, publisher, caption, December views (thousands)
  ["YAQzwDeJ9HA", "smiling", "Brahmanandam · Expert opinion", "SkyVideos Telugu",
    "ఒక్క రీల్ చూసి క్రికెట్ కోచ్ అయిపోయిన మా ఫ్రెండ్", 107],
  ["k4nI0D493qs", "smiling", "Krishna · Brahmi & Venu Madhav", "SriBalajiMovies",
    "సీరియస్‌గా ఉండమంటే మేమిద్దరం", 0],
  ["5t8zP5CkA5I", "smiling", "Iddarammayilatho · Brahmi & Ali", "SriBalajiMovies",
    "క్లాస్‌లో చివరి బెంచ్ మాకు దొరికితే", 0],
  ["lTRLJnOCKAo", "smiling", "Magadheera · Sunil & Ram Charan", "Geetha Arts",
    "ఫస్ట్ డే ఫస్ట్ షో టికెట్లు దొరికినప్పుడు", 0],

  ["4AmyXmeIRG4", "neutral", "Arjun · A day off", "SkyVideos Telugu",
    "ఆదివారం కాసేపు ఫోన్ పట్టుకోగానే అమ్మ", 146],
  ["2umx-SNbZGM", "neutral", "Naa Autograph · Sunil & Ravi Teja", "TeluguOne",
    "వేరే ఊర్లో మనోడు తెలుగు మాట్లాడగానే", 0],
  ["m2C-yUOk3nk", "neutral", "MCA · Nani & Vennela Kishore", "Telugu Filmnagar",
    "ఐదు నిమిషాల్లో వస్తా అని ఇంకా ఇంట్లోనే ఉన్న ఫ్రెండ్", 0],
  ["KVGRq-30ddY", "neutral", "Sunil · Always together", "SkyVideos Telugu",
    "ఒక్కడినే రమ్మంటే జంటగా వచ్చే మా వాడు", 72],

  ["2_Ruyab_Dyk", "surprised", "Venkatesh · The catch", "SkyVideos Telugu",
    "ఆఫర్ చూసి ఆర్డర్ చేశాక డెలివరీ ఛార్జీలు చూస్తే", 180],
  ["-ckjrz-s2z8", "surprised", "Preminchi Choodu · ANR & Jaggayya", "TeluguOne",
    "ఫ్రెండ్‌ని కాపాడటానికి వెళ్లి నేనే దొరికిపోయా", 0],
  ["9AjEvWEvmPk", "surprised", "Race Gurram · Allu Arjun", "Mango Comedy",
    "ఒక్క మ్యాచ్ గెలిచాక మా టీమ్ కాన్ఫిడెన్స్", 0],
  ["8gSYG0SspPY", "surprised", "Brahmachari Mogudu · Srilakshmi & Brahmi", "TeluguOne",
    "రిజల్ట్స్ వచ్చే రోజు నాలోని భక్తి", 0],

  ["5nynGdhQksE", "tired", "Rajinikanth · Job offer", "SkyVideos Telugu",
    "నిద్రపోదామని దుప్పటి కప్పుకోగానే ఇంకో పని", 61],
  ["Bm6f7vMUo34", "tired", "Iddarammayilatho · Brahmi meets Ali", "SriBalajiMovies",
    "నైట్ షిఫ్ట్ అయిపోయాక మా ఇద్దరి మాటలు", 64],
  ["gc656GVh8YY", "tired", "Modati Cinema · Venu Madhav", "SriBalajiMovies",
    "మీటింగ్ అయిపోయిందనగానే ఇంకో చిన్న డౌట్", 0],
  ["IA0sDb4J49s", "tired", "Nuvvu Vasthavani · Brahmanandam", "TeluguOne",
    "రేపటి నుంచి పొద్దున్నే లేస్తానని రోజూ నేనే", 0],
];

// Editorial opt-in for adult humour. This is separate from YouTube's restrictions.
const afterHours = [
  ["tuJdkClFec4", "smiling", "Anjaneyulu · Live TV mix-up", "Sun Gemini Comedy",
    "లైవ్‌లో ఉన్నామని మర్చిపోయిన మా బ్యాచ్"],
  ["v3AsCE5-Djw", "neutral", "Nari Nari Naduma Murari · Nirosha", "TeluguOne",
    "మాట ఒకటే… మా ఫ్రెండ్స్‌కి వినిపించే అర్థం వేరే"],
  ["xwOjM0QuKYs", "surprised", "Samajavaragamana · Police station", "aha videoIN",
    "డేట్‌కి ప్లేస్ ఎంచుకోమంటే మా వాడు చేసిన పని"],
  ["itf_sdpE-vo", "tired", "Desamudurs · Double meanings", "Volga Video",
    "అర్ధరాత్రి గ్రూప్ చాట్‌లో ఎవడూ సీరియస్‌గా ఉండడు"],
];

const makeMeme = (row, mature) => {
  const [id, mood, title, creator, caption, viewsK] = row;
  return { id, mood, title, creator, caption, mature, viewsK, lang: "te",
    categories: ["cinema", "movies", "comedy"], end: 45 };
};

export const CINEMA = [
  ...picks.map(row => makeMeme(row, false)),
  ...afterHours.map(row => makeMeme(row, true)),
];
