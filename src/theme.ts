import type { Theme } from '@luport/site-kit/Base.astro';

// Colours sampled from the in-game captures (ash sky, giant's hide, window light, roofs, moss).
export const palette = {
  ash: '#2b2b28',
  hide: '#5b5a50',
  fog: '#5e6065',
  paper: '#e6e0d0',
  window: '#e8a24f',
  roof: '#8c3b2a',
  moss: '#7c8a4f',
  muted: '#a09d8f',
};

export const theme = {
  bg: palette.ash,
  fg: palette.paper,
  accent: palette.window,
  muted: palette.muted,
  fontHeading: 'Georgia, "Iowan Old Style", "Palatino Linotype", serif',
  fontBody: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
} satisfies Theme;
