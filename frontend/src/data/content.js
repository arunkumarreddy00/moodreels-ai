// Shared site content. One source of truth for languages, categories and copy
// that the mobile app will reuse later (Phase 6).

export const LANGUAGES = [
  { code: "te", name: "Telugu", native: "తెలుగు" },
  { code: "en", name: "English", native: "English" },
  { code: "hi", name: "Hindi", native: "हिन्दी" },
  { code: "ta", name: "Tamil", native: "தமிழ்" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ml", name: "Malayalam", native: "മലയാളം" },
  { code: "mr", name: "Marathi", native: "मराठी" },
  { code: "bn", name: "Bengali", native: "বাংলা" },
];

// `icon` is a name from components/Icons.jsx. No emoji: shapes must match on every device.
export const CATEGORIES = [
  { id: "comedy", name: "Comedy", icon: "smile", hint: "Stand-up, sketches, funny shorts" },
  { id: "entertainment", name: "Entertainment", icon: "film", hint: "Talk shows, gossip, drama" },
  { id: "motivation", name: "Motivation", icon: "flame", hint: "Speeches, discipline, growth" },
  { id: "education", name: "Education", icon: "book", hint: "Explainers, lessons, exams" },
  { id: "facts", name: "Facts", icon: "bulb", hint: "Did-you-know, science shorts" },
  { id: "music", name: "Music", icon: "music", hint: "Songs, covers, lofi, edits" },
  { id: "movies", name: "Movies", icon: "clapper", hint: "Trailers, reviews, scenes" },
  { id: "technology", name: "Technology", icon: "cpu", hint: "Gadgets, AI, coding" },
  { id: "gaming", name: "Gaming", icon: "gamepad", hint: "Gameplay, esports, reviews" },
  { id: "relaxing", name: "Relaxing videos", icon: "moon", hint: "Ambient, nature, sleep" },
];

export const EXPRESSIONS = [
  { id: "smiling", label: "Smiling", icon: "face-smile" },
  { id: "neutral", label: "Neutral", icon: "face-neutral" },
  { id: "surprised", label: "Surprised", icon: "face-surprised" },
  { id: "tired", label: "Tired-looking", icon: "face-tired" },
];

export const STEPS = [
  {
    n: "01",
    title: "Get started",
    body: "Open the app or the site and pick the languages you speak. Choose one or many. You can change them at any time.",
    status: "Built on the website",
  },
  {
    n: "02",
    title: "Optional expression estimate",
    body: "Allow the camera if you want. We read a frame on your device and label it smiling, neutral, surprised or tired-looking. Skip it and pick your mood by hand.",
    status: "Built on the website",
  },
  {
    n: "03",
    title: "Confirm the mood",
    body: "You confirm or change the estimate. You stay in control. Expression is one weak signal, never the whole decision.",
    status: "Built on the website",
  },
  {
    n: "04",
    title: "Pick categories",
    body: "Choose from ten categories: comedy, motivation, music, movies, facts and more. Mix them freely.",
    status: "Built on the website",
  },
  {
    n: "05",
    title: "Get recommendations",
    body: "Languages, categories, the expression signal, watch history and your likes and dislikes combine into one ranked list.",
    status: "Phase 5",
  },
  {
    n: "06",
    title: "Watch and teach the AI",
    body: "Swipe, like, save, hide. Every action updates the ranking. Your feedback beats the camera estimate every time.",
    status: "Phase 4",
  },
];

export const FEATURES = [
  {
    icon: "globe",
    title: "Eight languages, one feed",
    body: "Telugu, English, Hindi, Tamil, Kannada, Malayalam, Marathi and Bengali. Pick several and switch whenever you like.",
    status: "Built on the website",
  },
  {
    icon: "target",
    title: "Category-first discovery",
    body: "Ten categories with tuned search terms per language, so Telugu comedy is really Telugu comedy.",
    status: "Phase 4",
  },
  {
    icon: "lock",
    title: "On-device expression check",
    body: "MediaPipe reads a frame on your phone. No frame leaves the device. No image or video is saved.",
    status: "Built on the website",
  },
  {
    icon: "smartphone",
    title: "Full-screen vertical feed",
    body: "Swipe up and down, like, share, save, hide. One feed across every supported source.",
    status: "Phase 4",
  },
  {
    icon: "brain",
    title: "Feedback that changes results",
    body: "Watch time, likes and hides adjust the ranking. Change language and the feed refreshes at once.",
    status: "Phase 5",
  },
  {
    icon: "play",
    title: "Official YouTube Data API",
    body: "Search by language and category, embeddable playback only, Shorts discovery where the API allows it.",
    status: "Phase 4",
  },
  {
    icon: "image",
    title: "Instagram, done by the rules",
    body: "Official links and permitted embeds for public professional accounts. No scraping. No re-uploads.",
    status: "Phase 4",
  },
  {
    icon: "battery",
    title: "Built for slow networks",
    body: "Cached searches, small payloads, placeholder posters and no background camera use.",
    status: "Phase 7",
  },
  {
    icon: "palette",
    title: "Premium by default",
    body: "Dark glass surfaces, purple and blue gradients, smooth motion, one design language for web and Android.",
    status: "Built on the website",
  },
];

export const PHASES = [
  { n: 1, title: "Architecture and website", detail: "Folder structure, documentation, eight-page responsive website.", state: "done" },
  { n: 2, title: "Languages and preferences", detail: "Language selection, storage, change anytime, settings model.", state: "done" },
  { n: 3, title: "Camera and expression estimate", detail: "Opt-in camera, MediaPipe on-device, neutral wording, no storage.", state: "done" },
  { n: 4, title: "Video sources", detail: "YouTube Data API search and playback, supported Instagram media.", state: "next" },
  { n: 5, title: "Recommendation engine", detail: "Ranking with preferences, expression signal, history and feedback.", state: "planned" },
  { n: 6, title: "Flutter Android app", detail: "Mobile build with the same design and the same feed.", state: "planned" },
  { n: 7, title: "Test and fix", detail: "Low-end device checks, slow network checks, bug fixes.", state: "planned" },
  { n: 8, title: "Deploy and APK", detail: "Public website, signed APK, download live on this site.", state: "planned" },
];

export const PRIVACY_SECTIONS = [
  {
    id: "camera",
    title: "Camera and facial data",
    body: [
      "The camera is optional. It never starts without your tap, and it never runs in the background.",
      "When you allow it, the expression estimate runs on your device. The face frame is processed in memory and thrown away.",
      "We do not store face images, face videos, face templates or face embeddings. We do not send them to a server.",
      "We do not estimate your real emotional state. We output one of four visual labels: smiling, neutral, surprised, tired-looking. You can correct it.",
      "The label stays in memory for your visit only. It is not saved to your device and not sent to a server. Reloading the page clears it.",
    ],
  },
  {
    id: "languages",
    title: "Language and category preferences",
    body: [
      "Your language and category choices are stored to build your feed. You can change or remove them in settings at any time.",
      "On the website, your languages and categories are stored in this browser with localStorage. You can change or delete them on the Profile page at any time.",
    ],
  },
  {
    id: "history",
    title: "Watch history and feedback",
    body: [
      "Likes, saves, hides and watch time improve the rank of your recommendations.",
      "You can clear history and feedback from your profile once that screen ships in Phase 5.",
    ],
  },
  {
    id: "third-party",
    title: "Third-party platforms",
    body: [
      "Videos come from YouTube through the official YouTube Data API and play through the official player.",
      "Instagram media is shown through official links and permitted embeds only. We do not scrape, download or re-upload creator content.",
      "YouTube and Instagram apply their own privacy terms when you watch their media.",
    ],
  },
  {
    id: "credentials",
    title: "Keys and infrastructure",
    body: [
      "API keys stay in the backend environment. The website and the app never receive them.",
      "Requests to YouTube and Instagram pass through our backend, which checks limits and caches results.",
    ],
  },
  {
    id: "contact",
    title: "Your requests",
    body: [
      "You can ask what we store about you and ask us to delete it.",
      "Write to the contact address on this site and we reply within a reasonable time.",
    ],
  },
];

export const FAQ = [
  {
    q: "Does the camera read my emotions?",
    a: "No. It gives a visual expression label: smiling, neutral, surprised or tired-looking. It cannot know how you feel. You confirm or change the label.",
  },
  {
    q: "Is my face recorded?",
    a: "No. The estimate runs on your device and the frame is discarded. No image or video is saved or uploaded.",
  },
  {
    q: "Why do some pages show no videos?",
    a: "The video feed connects in Phase 4 and needs a YouTube Data API key and a running backend. Instead of inventing results, the site tells you what is missing.",
  },
  {
    q: "When is the Android app ready?",
    a: "The Flutter build is Phase 6. Testing follows in Phase 7 and the APK is published in Phase 8. This page will show the real file only after it passes tests.",
  },
  {
    q: "Can I use Instagram Reels here?",
    a: "Only where the official API and embeds allow it. When direct playback is not possible, we open the original Reel on Instagram.",
  },
];
