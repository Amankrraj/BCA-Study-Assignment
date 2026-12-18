// Look and feel choices. Stored on this device only.
export const PALETTES = [
  { id: 'blue', name: 'Blue', light: '#1463ff', dark: '#5b8cff' },
  { id: 'graphite', name: 'Graphite', light: '#1c1c1c', dark: '#e8e8e8' },
  { id: 'emerald', name: 'Emerald', light: '#0e9f6e', dark: '#34d399' },
  { id: 'violet', name: 'Violet', light: '#6d4aff', dark: '#a48cff' },
  { id: 'rose', name: 'Rose', light: '#dd2f6a', dark: '#ff7099' },
  { id: 'amber', name: 'Amber', light: '#c27400', dark: '#ffb547' },
  { id: 'cyan', name: 'Cyan', light: '#0884a8', dark: '#38cfe8' },
];

export const FONTS = [
  { id: 'system', name: 'System', sample: 'Aa', stack: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif" },
  { id: 'rounded', name: 'Rounded', sample: 'Aa', stack: "ui-rounded, 'SF Pro Rounded', 'Nunito', 'Segoe UI', sans-serif" },
  { id: 'serif', name: 'Serif', sample: 'Aa', stack: "Georgia, 'Times New Roman', serif" },
  { id: 'mono', name: 'Mono', sample: 'Aa', stack: "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace" },
];

export const TEXT_SIZES = [
  { id: 'sm', name: 'Small', scale: 0.92 },
  { id: 'md', name: 'Normal', scale: 1 },
  { id: 'lg', name: 'Large', scale: 1.1 },
];

// One-tap looks: a mode plus a full set of look choices.
export const LOOK_PRESETS = [
  {
    id: 'midnight', name: 'Midnight', theme: 'dark',
    custom: { palette: 'blue', glass: true, blur: 30, strength: 68, font: 'system', size: 'md' },
  },
  {
    id: 'ocean', name: 'Ocean', theme: 'light',
    custom: { palette: 'cyan', glass: true, blur: 24, strength: 60, font: 'rounded', size: 'md' },
  },
  {
    id: 'paper', name: 'Paper', theme: 'light',
    custom: { palette: 'graphite', glass: false, blur: 10, strength: 40, font: 'serif', size: 'md' },
  },
  {
    id: 'forest', name: 'Forest', theme: 'dark',
    custom: { palette: 'emerald', glass: true, blur: 22, strength: 58, font: 'system', size: 'md' },
  },
];

export const DEFAULT_CUSTOM = {
  palette: 'blue',
  glass: true,
  blur: 22,
  strength: 58,
  font: 'system',
  size: 'md',
};
