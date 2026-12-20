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

export const PHASES = [
  { n: 1, title: "Architecture and website", detail: "Folder structure, documentation, responsive website.", state: "done" },
  { n: 2, title: "Languages and preferences", detail: "Language selection, storage, change anytime, settings model.", state: "done" },
  { n: 3, title: "Camera and expression estimate", detail: "Opt-in camera, MediaPipe on-device, neutral wording, no storage.", state: "done" },
  { n: 4, title: "Video sources", detail: "Curated catalogue, YouTube and NASA playback, likes and favourites.", state: "done" },
  { n: 5, title: "Recommendation engine", detail: "Expand beyond local ranking with live search and more sources.", state: "next" },
  { n: 6, title: "Flutter Android app", detail: "Mobile build with the same design and the same feed.", state: "planned" },
  { n: 7, title: "Test and fix", detail: "Low-end device checks, slow network checks, bug fixes.", state: "planned" },
  { n: 8, title: "Deploy and APK", detail: "Signed Android release and download link.", state: "planned" },
];

export const PRIVACY_SECTIONS = [
  {
    id: "camera",
    title: "Camera and facial data",
    body: [
      "The camera is optional. You start it by tapping Allow camera. Leaving the scan page stops the camera.",
      "When you allow it, the expression estimate runs on your device. The face frame is processed in memory and thrown away.",
      "We do not store face images, face videos, face templates or face embeddings. We do not send them to a server.",
      "We do not estimate your real emotional state. We output one of four visual labels: smiling, neutral, surprised, tired-looking. You can correct it.",
      "A successful scan starts a matching video. The label stays in memory for your visit only. It is not saved to your device and not sent to a server. Reloading the page clears it.",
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
      "This browser stores the IDs of videos you like or save. History records the video and time when playback starts. Recent plays and likes help order the feed.",
      "Open Profile to clear a list or delete all saved preferences and activity. Clearing this site’s browser data also removes these lists.",
    ],
  },
  {
    id: "third-party",
    title: "Video, font and model providers",
    body: [
      "MoodReels Originals play from this site. External thumbnails load directly from YouTube and NASA. Opening a video contacts the provider. YouTube playback uses its embedded player. These requests can share your IP address, browser details and the requested video with the provider.",
      "Google Fonts supplies the typefaces. Google and jsDelivr supply the on-device model and its runtime when you start a scan. Camera frames and the selected mood label stay on your device.",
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
