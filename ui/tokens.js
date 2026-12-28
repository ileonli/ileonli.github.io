const tones = ["slate", "orange", "green", "purple", "cyan", "magenta"];

export function tokenTone(text) {
  let hash = 2166136261;
  for (const char of text) {
    hash = Math.imul(hash ^ char.codePointAt(0), 16777619) >>> 0;
  }
  return tones[(hash >>> 1) % tones.length];
}
