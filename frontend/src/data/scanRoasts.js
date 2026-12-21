import { SCAN_LINES } from "./adultRoasts.js";

// Original MoodReels voice tracks. Each entry contains the file stem, two
// spoken lines, punchline cue and duration in seconds. See public/roasts/CREDITS.txt.
export const VOICES = {
  smiling: [
    ["smiling-1","మావా, ఒకసారి నీ ఫేసు చూడు!","ఏంట్రా ఆ నవ్వు? ఫ్రీగా ఇస్తే పళ్ళన్నీ చూపిస్తావా?",2.13,5.33],
    ["smiling-2","ఒరేయ్, ఏంట్రా అలా నవ్వుతున్నావ్?","నీ జోకుకి నువ్వే నవ్వుకుంటే మేమేంట్రా, దిష్టి తీయాలా?",2.26,5.65],
    ["smiling-3","రేయ్, ఆ వెధవ నవ్వు ఆపరా!","నిన్ను చూసి నవ్వుతున్నారు రా, నువ్వేసిన జోకుకి కాదు!",2.13,5.29],
    ["smiling-4","మావా, కాస్త నోరు మూయవా?","నవ్వమంటే నీ పళ్ళకి గ్రూప్ ఫోటో తీయిస్తున్నావేంట్రా?",1.97,5.26],
    ["smiling-5","ఆ దొంగ నవ్వు ఏంట్రా బాబు!","నీ ఫేసు చూస్తేనే తెలిసిపోతోంది, ఏదో దొబ్బేసి వచ్చావని!",1.94,5.85],
    ["smiling-6","ఒరేయ్, ఆ నవ్వుకి ఆ పోజు ఏంట్రా?","నీ ఫోటోకి నువ్వే లైకు కొట్టి, నువ్వే సిగ్గు పడుతున్నావా?",2.44,5.9],
    ["smiling-7","మావా, ఆ ఎక్స్ప్రెషన్ చూశావా?","పెళ్లి చూపుల్లో కాఫీ కప్పు పడేసి, ఏం కాలేదన్నట్టు నవ్వుతున్నావ్!",2.14,6.47],
    ["smiling-8","అబ్బా, ఏం నవ్వుతున్నావ్ రా!","నీకు నువ్వే హీరో అనిపిస్తున్నావ్ కదూ? మాకు మాత్రం కమెడియన్ రా!",1.94,5.81],
    ["smiling-9","ఏరా ఎర్రిపప్పా, ఆ నవ్వేంటి?","క్రష్ నీ స్టోరీ చూసిందా? మావా, అది నీ ఫేక్ అకౌంటే రా!",2.16,5.96],
  ],
  neutral: [
    ["neutral-1","మావా, నీ మొహం ఒక్కసారి చూసుకో!","ఫోటో తీయమన్నానా? పాస్ పోర్టు ఆఫీసులో కూర్చోమన్నానా?",2.44,5.7],
    ["neutral-2","ఒరేయ్, కాస్త కదలరా బాబు!","నీ బొక్కలో పోజు చూసి ఫోను హ్యాంగ్ అయిందనుకున్నా!",2.07,5.22],
    ["neutral-3","ఏంట్రా ఆ సీరియస్ లుక్కు?","నీ వెనక బొమ్మకి ఉన్న ఎక్స్ప్రెషన్ కూడా నీకు లేదురా!",1.59,4.93],
    ["neutral-4","మావా, ఆ ఫేసు ఏంట్రా?","నవ్వితే నీ అకౌంట్లో డబ్బులు కట్ అవుతాయా ఏంటి?",1.77,4.6],
    ["neutral-5","ఏంట్రా ఆ చూపు, పెద్ద హీరోలా?","బిల్డప్పేమో బాహుబలి, కదలిక మాత్రం ఆధార్ కార్డు ఫోటో!",2.18,6.1],
    ["neutral-6","రేయ్, అంత సీను లేదులే!","మైకు మ్యూట్ చేయమంటే మొహాన్ని కూడా మ్యూట్ చేశావేంటి?",1.82,5.11],
    ["neutral-7","మావా, నువ్వు లైవులోనే ఉన్నావా?","ఒక్కసారి రెప్ప కొట్టరా వెధవా, స్క్రీన్ షాట్ అనుకున్నా!",2.14,5.86],
    ["neutral-8","అబ్బా, ఏం పోజు కొట్టావ్ రా!","జోకు అర్థం కాలేదంటే చెప్పు, ఆలోచిస్తున్నట్టు నటించకు!",2.13,5.86],
    ["neutral-9","ఒరేయ్, ఆ ఫేసులో ఫీలింగ్ ఏదిరా?","నీ మొహం స్కాన్ చేస్తే కెమెరా కూడా బొక్కలే అంది!",2.31,5.44],
  ],
  surprised: [
    ["surprised-1","ఏంట్రా మావా, ఆ నోరు అలా తెరిచావ్?","నీ ఫేసు నీకే ఫస్ట్ టైమ్ కనిపించిందా ఏంటి?",2.57,5.37],
    ["surprised-2","ఒరేయ్, నోరు మూయరా!","ఒక్క సెల్ఫీ కోసం నోరు తెరిచి, ఈగలకి ఎంట్రీ ఫ్రీ అంటావేంట్రా?",1.6,5.78],
    ["surprised-3","మావా, అంత షాక్ ఏంట్రా?","ఫిల్టర్ తీసేసరికి నీ అసలు మొహం చూసేశావా?",1.92,4.87],
    ["surprised-4","ఏరా, ఆ కళ్ళు ఏంట్రా బాబు!","ఒక్క లైకు వచ్చిందని ఇంత షాకా? అది నీదే రా వెధవా!",2,5.82],
    ["surprised-5","కొంప దొబ్బిందా మావా?","ముఖం చూస్తే తెలుస్తోంది, స్క్రీన్ షాటు వాడికే పంపేశావని!",1.45,5.53],
    ["surprised-6","అబ్బా, ఏం రియాక్షన్ ఇచ్చావ్ రా!","నోరు తెరవమంది కెమెరా కాదు రా, పళ్ళ డాక్టరు!",2.21,5.26],
    ["surprised-7","రేయ్, అలా గుడ్లు మిటకరించకు!","నీ ఫోన్లో ఫ్రంట్ కెమెరానే రా అది, దెయ్యం కాదు!",2.14,4.98],
    ["surprised-8","ఒరేయ్, కనుబొమ్మలు కిందకి దించు!","స్కాన్ చేస్తున్నాను రా, నీ చాట్లు చదవట్లేదు!",2.3,5.11],
    ["surprised-9","మావా, ఏందిరా ఆ ఎక్స్ప్రెషన్?","నోరు అంత తెరిస్తే పక్కోడి ఫేసు కూడా స్కాన్ అయిపోద్ది!",2.12,5.64],
  ],
  tired: [
    ["tired-1","మావా, నీ ఫేసు చూడు ఒకసారి!","సెల్ఫీ తీయడానికి వచ్చావా? ఇక్కడే దుప్పటి కప్పేయమంటావా?",2.09,5.61],
    ["tired-2","ఒరేయ్, కళ్ళు తెరవరా బాబు!","నీకు గుడ్ మార్నింగ్ చెప్పేలోపే నువ్వు గుడ్ నైట్ చెప్పేశావ్!",2,5.58],
    ["tired-3","రేయ్, ఏంట్రా ఆ నిద్ర మొహం?","రాత్రంతా రీల్స్ చూసి ఇప్పుడు నన్ను జోలపాట పాడమంటావా?",2.03,5.65],
    ["tired-4","మావా, ఆ రెప్పలకి ఏమైందిరా?","ఫోన్ బ్యాటరీ ఫుల్లు, నీ మొహం మాత్రం రెండు శాతమే!",2.32,5.56],
    ["tired-5","ఒరేయ్ కుంభకర్ణా, లేరా!","నీ ఫేసు స్కాన్ చేసేలోపే నీకు రెండు కలలు వచ్చేసాయా?",1.79,5.24],
    ["tired-6","ఏంట్రా నాయనా ఆ చూపు?","ఫ్రంట్ కెమెరా ఓపెన్ చేశావా, నిద్ర మాత్ర వేసుకున్నావా?",1.62,5.09],
    ["tired-7","ఒరేయ్, ఒక్క సెకను ఆగరా!","స్కాన్ అయిపోయాక పడుకో. మరీ ఇంత బద్ధకం ఏంట్రా వెధవా?",1.89,5.46],
    ["tired-8","నీ ఫేసు చూస్తే నాకే నిద్రొస్తోందిరా!","నువ్వు రీల్ పెడితే దానికి లైకు కాదు, అలారం పెట్టాలి!",2.58,5.87],
    ["tired-9","మావా, కళ్ళు మూసుకుపోతున్నాయ్!","ఇంకో రీల్ అంటావేంట్రా? ఫోను పక్కకి దొబ్బేయ్, పడుకో!",2.17,5.9],
  ],
};

// Reaction clips use the publisher's player. These are editorial picks, in
// order within each expression. No third-party footage or dialogue is bundled.
const newShorts = [
  ["smiling","6C6z-LOaL7Y","Brahmi · Look who’s laughing","Sandy"],
  ["smiling","Xm6CaPdQR2A","Brahmanandam · That look","TeluguOne"],
  ["smiling","SPpIjYKlRT0","The friend who never pays","AJ PRESENTS"],
  ["smiling","6fXzr4m_wY0","Tag that friend","Mr Naveen Rdz"],
  ["neutral","A_JjSyPlpiY","Brahmi · Serious warning","Santhosh Entertainments"],
  ["neutral","C6CriCiRFc8","Enti nee problem?","RIYA"],
  ["neutral","xEAidSfgm0Y","Chi pora!","PlayEven"],
  ["neutral","Wr6dtikQpG8","Brain vs mouth","Spot UR FunTime"],
  ["surprised","mdR8RZirvsg","Brahmi · Full shock","AIO Entertainments"],
  ["surprised","UJxjJu07dag","Arey entra idi?","NAVARLI Vlogs"],
  ["surprised","rFhxapGVxEk","Harika’s double take","Bandari Poojitha Official"],
  ["surprised","6mXS1pPJBjU","Doctor shock","Nani Vijayawada abbayi"],
  ["tired","0C5ljZZne2A","Two hours of sleep","NavvaliBro"],
  ["tired","Wa9w_AmcX0Q","Just one more scroll","Mr Prince Raut"],
  ["tired","NFcvflRvo6I","Three hours of sleep","with_arundeep"],
  ["tired","-d71RMjzCn8","Eyes open in class","VLC - Telugu"],
];
const picks = [
  ...newShorts.map(row => [...row, SCAN_LINES[row[1]][1]]),

  ["smiling", "eocl-8YrJJM", "Aa Navvu Enti Ra Babu", "Srk Roast Adda", "ఏంట్రా ఆ నవ్వు?"],
  ["smiling", "8-t_i_Z4T9k", "Brahmanandam · The laugh", "MCR Gaming Yt", "నవ్వు ఆపడం కష్టమే!"],
  ["smiling", "yluQahLw_aI", "Sunil · That laugh", "telugu dialogues", "ఆ నవ్వుకి కౌంటర్ ఇదే!"],
  ["smiling", "EC7DmBOGIbI", "Brahmanandam · Mirror check", "SKA Roams", "అద్దంలో చూసుకుని మురిసిపోకు మావా!"],

  ["neutral", "C1LvrgY6CAI", "Aa Matladu · Say something", "Memes Page Telugu", "మాట్లాడవయ్యా బాబూ!"],
  ["neutral", "xcMkw4n4FLU", "Nagarjuna · Hmm", "Entertainment tv Telugu", "నీ రియాక్షన్ మొత్తం ఒక్క హ్మ్!"],
  ["neutral", "CeehmAH2gz0", "Allu Aravind · That expression", "creativity channel", "ఏంట్రా ఆ సీరియస్ లుక్?"],
  ["neutral", "CfUKJFymAmw", "Who left that comment?", "SMS Telugu Studio", "మొహం సైలెంట్, కామెంట్ మాత్రం వైలెంట్!"],

  ["surprised", "9-RhwmDG9qo", "Ippudu Ayyava Shock", "CHILIPI_MEMES", "ఇప్పుడు తగిలిందా షాక్?"],
  ["surprised", "6O1QKMSvhGo", "Brahmanandam · Overacting", "#puchakaya", "అబ్బా, ఏం ఓవరాక్షన్!"],
  ["surprised", "DOdBGQLHRGA", "Say that again", "HARSHA DRAGON", "ఏమన్నావ్ బాబూ? ఇంకోసారి చెప్పు!"],
  ["surprised", "l0dtEZN_z7Y", "Audience shock", "M69 Public Talk", "షాక్ తిన్నావా మావా?"],

  ["tired", "sKSqH4GxVmI", "Sleeping Don Brahmi", "J Ravi", "బ్రహ్మీ కూడా నిద్రపోయాడు!"],
  ["tired", "xJUFNlcKuwo", "Are we awake yet?", "with_arundeep", "కళ్లు తెరిస్తే కదా తెలిసేది!"],
  ["tired", "ilhgXQkxLF8", "The afternoon nap", "pure_entertainment_4_u_", "కాసేపు పడుకున్నా, ఏ రోజురా ఇది?"],
  ["tired", "smafNKTMeYo", "Too tired to react", "jithin", "మొహం చూస్తేనే తెలుస్తోంది!"],
];

export const REACTIONS = picks.map(([mood, id, title, creator, caption]) => ({
  id, title, mood, creator, caption, lang: "te", reactionClip: true, end: 14,
  categories: ["reactions", "comedy"],
}));

// Each local time window has one situational joke per expression.
export const MOMENTS = [
  ["morning","smiling","YdbWv_7dJk8","Crazy Boys","Tea break trouble","setb-1","నవ్వుకో మావా, ఇంకా నవ్వుకో!","బెడ్ కాఫీ అడిగావ్, అమ్మ చేతిలో చీపురు చూసినా అదే నవ్వు ఉండాలి!",2.15,6.44],
  ["morning","neutral","sMYz87eQmSI","Soo Navvuko","Seen vs. react","setb-2","పొద్దున్నే ఏంట్రా ఆ రాయి మొహం?","గుడ్ మార్నింగ్ మెసేజులన్నీ చూసి, ఒక్కదానికీ జవాబు ఇవ్వవా బాబూ?",2.24,6.58],
  ["morning","surprised","9aLCjgz_TLk","SrilathaPaWan","Morning surprise","setb-3","ఆ షాక్ ఏంట్రా మావా?","అలారం ఐదుకి పెట్టి, ఇప్పుడు టైము చూసి గుండె ఆగిపోయిందా?",1.44,5.33],
  ["morning","tired","ZrneWvmIGl0","LaughWithMe999","Late to the shoot","setb-4","కళ్ళు ఇంకా తెరవలేదేంటి మావా?","ఐదు నిమిషాలు అంటావ్, నీ బస్సు ఊరు దాటేసింది రా!",1.89,5.16],
  ["day","smiling","fl6gQsCJF_4","ItsManaswini","That hungry friend","setb-5","బాబూ ఆ నవ్వు ఆపరా!","నీ డబ్బా ఖాళీ చేసి, పక్కోడి డబ్బా వైపు చూస్తే మాకు తెలీదా?",1.73,6.14],
  ["day","neutral","4TzbOavBPxA","MCF - Middle Class Family","Boss vs. employee","setb-6","ఆఫీసులో ఆ పోజు ఏంట్రా?","పని ఏం చేశావని అడిగితే వైఫై పోయినట్టు ఫ్రీజ్ అయిపోయావే!",1.75,5.85],
  ["day","surprised","2lx4pDlvXiQ","Emira Balaraju","Biryani for lunch","setb-7","నోరు అంత తెరిచావేంట్రా?","బిర్యానీలో లెగ్ పీసు అనుకుని ఏలకులు కొరికావా ఏంటి?",1.75,5.36],
  ["day","tired","6_QDir0blAg","Minku Tinku","Lunch break friends","setb-8","మావా, నీ ఫేసు చూసుకో!","లంచ్ బ్రేక్ ఇచ్చారు రా, పడుకోడానికి బెర్తు బుక్ చేసుకోమనలేదు!",1.87,5.81],
  ["evening","smiling","2malWCVhkFw","Harish editz","Tag the gang","setb-9","ఆ దొంగ నవ్వు నాకు తెలుసు మామా!","ఫ్రెండ్ పార్టీ ఇస్తానంటే సాయంత్రం దాకా పస్తులున్నావు కదా?",2,5.69],
  ["evening","neutral","IjQLvzfdaW0","Sainath Satya Shorts","That friend who’s late","setb-10","ఏందిరా అంత సీరియస్ గా ఉన్నావ్?","దారిలో ఉన్నా అన్న ఫ్రెండు, ఇంకా స్నానం కూడా చేయలేదని తెలిసిందా?",1.91,5.81],
  ["evening","surprised","B-3SY7B84u0","Telugu Trolls Mowa","That cricket shot","setb-11","మావా ఆ కళ్ళు ఏంట్రా?","ఎవడ్రా ఇంత టాలెంట్ అన్నారంటే పొగిడారని కాదు, క్యాచ్ వదిలేశావ్ రా!",1.42,6.25],
  ["evening","tired","7sWUEs6pQnE","Telugu Filmnagar","Brahmi · Hands off","setb-12","అబ్బా ఏం అలసిపోయావ్ రా!","సాయంత్రం వర్కవుట్ అన్నావ్. టీవీ రిమోట్ ఎత్తి దించడమేనా?",1.7,5.46],
  ["night","smiling","Hpab0dUxPyw","Vikram Trolls Adda","The comments section","setb-13","రాత్రి పూట ఆ వెకిలి నవ్వు ఏంట్రా?","రీలు ఎప్పుడో అయిపోయింది, కామెంట్లలో ఇంకా కాపురం పెట్టావా?",2.44,6.32],
  ["night","neutral","a8YUzWkef2g","Meghanadh.laughs","A phone’s life","setb-14","మావా నీ మొహం నువ్వు చూడు!","అర్ధరాత్రి దాటినా నీ వేలే కదులుతోంది. మిగతా బాడీ నిద్రపోయిందా?",1.75,6.12],
  ["night","surprised","t1wpTAygmPI","Mana Heros","Midnight biryani","setb-15","నీ యెంకమ్మా, ఆ నోరేంటి?","పన్నెండు దాటాక బిర్యానీ కనిపిస్తే డైటు దొబ్బిందా మావా?",1.87,5.61],
  ["night","tired","Z9bSTsebbh8","YL CREATION","Don’t wake me","setb-16","ఒరేయ్ ఆ నిద్ర మొహం చూడు!","నువ్వు ఫోనుని చార్జింగులో పెట్టావు. నిన్ను ఎవడు పెట్టాలిరా?",1.86,5.46],
].map(([slot, mood, id, creator, title, ...line]) => ({
  slot, mood, id, creator, title, line, caption: line[2], lang: "te", reactionClip: true, end: 14,
  categories: ["reactions", "comedy"],
}));

// New clips always use their own roast. The older cuts remain in Explore.
const fresh = new Set(newShorts.map(row => row[1]));
export function withRoast(item, offset, scan = false) {
  if (item.custom && !item.spoken) return item;
  const lines = VOICES[item.mood];
  let explicitLine;
  if (scan && item.custom) {
    const matching = REACTIONS.filter(v => v.mood === item.mood);
    explicitLine = SCAN_LINES[matching[offset % matching.length].id];
  } else if (scan || fresh.has(item.id)) {
    explicitLine = SCAN_LINES[item.id];
  }
  const [name, setup, punch, cue, duration] = explicitLine || item.line || lines[offset % lines.length];
  return { ...item, roast: true, explicit: !!explicitLine, caption: item.custom ? item.caption : setup + " " + punch,
    voice: { src: "roasts/" + name + ".mp3", setup, punch, cue, duration } };
}
