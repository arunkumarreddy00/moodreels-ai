// Only public Reel shortcodes are stored. Playback and sound belong to Instagram.
export const INSTAGRAM = [
  ["DQtJ5H3EfEq", "yuvatha_hub", "Peddi · Chikiri Chikiri", "smiling", "స్టెప్పు ఒక్కటే నేర్చుకున్నావ్. పెళ్లి మొత్తం అదే వేస్తావా?"],
  ["DS43GYGD6yx", "varshabollamma", "Varsha’s expressions", "neutral", "లోపల వంద డైలాగులు. బయట మాత్రం ఒక్క ‘హ్మ్’."],
  ["DRZXn64kkoE", "jahnavi.palamury", "Jahnavi · Hyderabad humour", "surprised", "నీ ఇంటికి దారి చెప్పేలోపే డెలివరీ బాయ్‌కి తెలుగు వచ్చేసింది!"],
  ["COiSf4zj2Uu", "chicha_charles", "Oosu Podu", "tired", "నిద్రొస్తోంది అంటావ్. పాట మొదలైతే నీలో సింగర్ లేస్తాడు!"],
  ["DVEYftugQdZ", "khan_.dada_", "Aura of Ustaad · Khan Dada", "smiling", "ఎంట్రీకి బ్యాక్‌గ్రౌండ్ మ్యూజిక్ కావాలంట. వచ్చేది టీ కొట్టుకే కదా!"],
  ["DVESKc8jzA-", "memes_chupistha_chustava", "Aura of Ustaad · Meme cut", "neutral", "నీ సైలెన్స్‌కి బిల్డప్ ఇచ్చేది నీ ఫ్రెండ్స్ మాత్రమే."],
  ["DQstWVNk-Sc", "ny2moon", "Peddi · Dance remix", "surprised", "అద్దం ముందు వేసిన స్టెప్పు వీడియోలో ఇలా వచ్చిందేంటి?"],
  ["DVD-PEekxpL", "n_n_u_c_", "Aura of Ustaad · Fan edit", "tired", "నీకు మాస్ ఎంట్రీ కావాలి. సోఫా నుంచి లేవడానికి మాత్రం ఓపిక లేదు."],
  ["CJ-hP9Xj6k6", "chicha_charles", "Gunna Gunna Mamidi", "smiling", "నీ బాత్రూమ్ కచేరీకి పక్కింటి వాళ్లు కూడా ఫ్యాన్స్ అయిపోయారా?"],
  ["CKOTyXWjqV6", "chicha_charles", "Chusthu Chusthune", "neutral", "ఎవరికోసం స్టేటస్ పెట్టావో వాళ్లు తప్ప అందరూ చూసేశారు!"],
  ["DVEOb7DE-iU", "twitterkurodu", "Aura of Ustaad · Reaction", "surprised", "నీ ఎలివేషన్‌కి నీ ఫ్రెండ్స్ కౌంటర్ రెడీ చేశారా?"],
  ["CPN02HgjRdZ", "chicha_charles", "Pasi Chilaka", "tired", "రాత్రి ప్లేలిస్ట్‌కి ముగింపు ఉంది. నీ స్క్రోలింగ్‌కి లేదేంటి?"],
].map(([reel, name, title, mood, caption]) => ({
  id: "ig-" + reel, reel, creator: "@" + name, title, mood, caption,
  lang: "te", categories: ["instagram", "comedy"],
}));
