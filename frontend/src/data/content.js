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
  { id: "reactions", name: "Telugu reactions", icon: "smile", hint: "Laughs, stares, double takes and sleepy reactions" },
  { id: "creators", name: "Telugu creators", icon: "flame", hint: "Comedy about friends, exams, work and home" },
  { id: "instagram", name: "Instagram Reels", icon: "camera", hint: "Browse creator Reels and tap to play" },
  { id: "cinema", name: "Telugu cinema memes", icon: "clapper", hint: "Telugu reactions with movie audio" },
  { id: "memes", name: "Animated memes", icon: "face-smile", hint: "Original animated jokes" },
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

export const PHASES = [
  { n: 1, title: "Architecture and website", detail: "Folder structure, documentation, responsive website.", state: "done" },
  { n: 2, title: "Languages and preferences", detail: "Language selection, storage, change anytime, settings model.", state: "done" },
  { n: 3, title: "Camera and expression estimate", detail: "Opt-in camera, MediaPipe on-device, neutral wording, no storage.", state: "done" },
  { n: 4, title: "Video sources", detail: "YouTube, Instagram and NASA videos, likes and favourites.", state: "done" },
  { n: 5, title: "Recommendation engine", detail: "Expand beyond local ranking with live search and more sources.", state: "next" },
  { n: 6, title: "Flutter Android app", detail: "Mobile build with the same design and the same feed.", state: "planned" },
  { n: 7, title: "Test and fix", detail: "Low-end device checks, slow network checks, bug fixes.", state: "planned" },
  { n: 8, title: "Deploy and APK", detail: "Signed Android release and download link.", state: "planned" },
];

export const PRIVACY_SECTIONS = [
  {
    id: "camera",
    title: "Camera, photos and facial data",
    body: [
      "The camera is optional. You start it by tapping Scan my face on the scan page. Leaving the scan page stops the camera.",
      "You can choose a photo instead. Selecting a photo starts a single scan without opening the camera. Your image stays on your device.",
      "The expression model processes one frame or photo in memory. MoodReels discards its copy after the scan.",
      "We do not store face images, face videos, face templates or face embeddings. We do not send them to a server.",
      "The model estimates whether your expression looks smiling, neutral, surprised or tired. It cannot tell how you actually feel.",
      "A successful scan immediately starts a short Telugu roast with strong language for adults. Your browser uses the estimated expression and local hour to choose a joke. Reloading the page clears the estimate.",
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
      "Your browser stores video IDs for likes and saves. History records when a video starts or an Instagram embed opens. Instagram controls playback inside the embed. Recent items and likes help order your feed.",
      "The separate double-meaning cinema collection is off by default. Only your confirmation enables those clips for this visit. A scan never estimates age. Reloading hides those clips, including saved items, until you opt in again.",
      "Open Profile to clear your saved preferences and activity in this browser. Clearing this site’s browser data also removes these lists.",
    ],
  },
  {
    id: "local-library",
    title: "Local admin library",
    body: [
      "In the local preview, Admin saves links, titles, creator names, punchlines, matching rules and copies of uploaded clips on this computer. Viewers can watch active clips. The local server requires owner sign-in to manage the library or preview paused uploads.",
      "The password tool saves a salted password hash on this PC. The editor holds a temporary sign-in token in memory for up to 15 minutes. Sign out before sharing the device.",
      "Use Remove in Admin to delete an entry from the local library. Clearing your browser data leaves the library in place. Adding a clip here does not publish it to GitHub or social media.",
    ],
  },
  {
    id: "third-party",
    title: "Video, font and model providers",
    body: [
      "The browser requests a prerecorded Telugu voice file and a video for the selected joke. The voice file name, video ID and browser history can indicate which expression the joke matches.",
      "MoodReels Originals play from this site. External thumbnails load directly from YouTube and NASA. YouTube and Instagram clips play in their providers’ players. Opening an Instagram Reel loads the Instagram embed. These services may receive your IP address, browser details and the requested video ID.",
      "Google Fonts supplies the typefaces. Google and jsDelivr supply the on-device model and its runtime when you start a scan. The scan runs on this device. Camera frames and photos stay here.",
      "A copied video link contains the video ID. It excludes your preferences and mood.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: ["The contact form opens your email app. You choose whether to send the message."],
  },
];

export const FAQ = [
  { q: "Does the camera read emotions?", a: "It suggests a filter based on one visible expression. You can use every video feature without the camera." },
  { q: "Where do my saved videos go?", a: "Open Favourites to see Saved, Liked and History. They stay in this browser and do not sync to other devices." },
  { q: "Why won’t a video play?", a: "Hosts can restrict playback by region or browser. Use the source link under the player or try another video." },
  { q: "Can I search all of YouTube?", a: "Explore searches the curated catalogue. Use the original source link to continue on YouTube." },
  { q: "Is there an Android app?", a: "There is no Android download yet. You can open the website in your phone’s browser." },
];
