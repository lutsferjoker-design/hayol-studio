export interface CanvasPreset {
  id: string;
  label: string;
  width: number;
  height: number;
}

export const YOUTUBE_CANVAS_PRESETS: CanvasPreset[] = [
  { id: 'video-thumbnail', label: 'Video muqovasi · 16:9', width: 1280, height: 720 },
  { id: 'video-full-hd', label: 'YouTube video · Full HD · 16:9', width: 1920, height: 1080 },
  { id: 'channel-banner', label: 'Kanal banneri · 16:9', width: 2560, height: 1440 },
  { id: 'profile-picture', label: 'Profil rasmi · 1:1', width: 800, height: 800 },
  { id: 'shorts-video', label: 'Shorts · 9:16', width: 1080, height: 1920 },
  { id: 'community-square', label: 'Hamjamiyat posti · 1:1', width: 1080, height: 1080 },
  { id: 'community-portrait', label: 'Hamjamiyat posti · 4:5', width: 1080, height: 1350 },
  { id: 'community-landscape', label: 'Hamjamiyat posti · 16:9', width: 1280, height: 720 },
];

export function getCanvasPreset(id: string): CanvasPreset | undefined {
  return YOUTUBE_CANVAS_PRESETS.find((preset) => preset.id === id);
}

export function getCanvasPresetForSize(width: number, height: number): CanvasPreset | undefined {
  return YOUTUBE_CANVAS_PRESETS.find((preset) => preset.width === width && preset.height === height);
}
