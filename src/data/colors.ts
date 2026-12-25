import type { Color } from './projects';

/* g ground, t text, line fine rules, duo the two tones of the portrait filter */
export const COLORS: Record<Color, { g: string; t: string; line: string; duo: [string, string] }> = {
  petrol: { g: '#0f4756', t: '#ffffff', line: '#2c6272', duo: ['#062530', '#7cc4cf'] },
  coral: { g: '#ff7a5c', t: '#0c2b36', line: '#f0957f', duo: ['#7a2413', '#ffd2c4'] },
  mint: { g: '#d9efec', t: '#0c2b36', line: '#bfe0dc', duo: ['#0f4756', '#e6f6f3'] },
  sky: { g: '#a9dfe6', t: '#0c2b36', line: '#8ecdd6', duo: ['#0c2b36', '#a9dfe6'] },
  night: { g: '#0c2b36', t: '#ffffff', line: '#28505e', duo: ['#02141b', '#5f9dab'] },
  peach: { g: '#ffd3c2', t: '#0c2b36', line: '#f3bda8', duo: ['#0f4756', '#ffd3c2'] },
};
