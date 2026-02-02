
import React from 'react';

export const FONTS = [
  { name: 'DeRose Default (Serif)', value: "'Playfair Display', serif" },
  { name: 'Modern Clean', value: "'Inter', sans-serif" },
  { name: 'Impact Bold', value: "'Montserrat', sans-serif" },
  { name: 'Cinematic Tall', value: "'Bebas Neue', cursive" },
];

export const GRID_MODES = {
  NONE: 'none',
  RULE_OF_THIRDS: 'thirds',
  FIBONACCI: 'fibonacci',
  CENTER_CROSS: 'cross',
};

export const COLORS = {
  PRIMARY: '#ff2d55', // TikTok Pink/Red
  SECONDARY: '#25f4ee', // TikTok Cyan
  BG_NAV: '#121212',
  BG_TIMELINE: '#181818',
};

export const Icons = {
  Play: () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>,
  Pause: () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>,
  Plus: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>,
  Text: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 7V4h16v3M9 20h6M12 4v16"/></svg>,
  Music: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 19V6l12-3v13M9 10l12-3M9 14l12-3"/></svg>,
  Magic: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 3l3.057 2.197L10 8 8.197 9.057 6 12l-1.057-3.057L2 8l3.057-2.197L5 3zM15 13l3.057 2.197L20 18l-1.803 1.057L16 22l-1.057-3.057L12 18l3.057-2.197L15 13zM19 3l1.528 1.098L22 6l-1.472 1.098L19 9l-1.098-1.472L16 6l1.472-1.098L19 3z"/></svg>,
  Grid: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16M12 4v16M6 4v16M18 4v16"/></svg>,
};
