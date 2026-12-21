// Start the audio session on a deliberate scan, photo or manual-preview tap.
// No microphone input. Only original same-origin audio is decoded here.
let context;
export function prepareVoice() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    if (!context || context.state === "closed") context = new AudioContext();
    if (context.state === "suspended") context.resume().catch(() => {});
    return context;
  } catch {
    return null;
  }
}
