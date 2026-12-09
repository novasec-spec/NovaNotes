// src/constants/theme.ts

export const Colors = {
  light: {
    // 🌟 THESE ARE YOUR ORIGINAL LIGHT MODE COLORS 🌟
    background:  '#FFF0F5', // Your original WHITE / TAB_BG
    card: 'white',       // Your original TAB_BG
    text: '#2D2D2D',       // Dark text for readability on white
    textSoft: '#C4A0B8',   // Your original TEXT_SOFT
    primary: '#FF6B9D',    // Your original PINK (Signature color!)
    border: '#FFE4EE',     // Your original borderTopColor
    accent: '#F59E0B',     // Your secret dot color
    muted: '#8A7385',      // Secondary text (used across many screens)
    input: '#FFF7FA',      // Text input backgrounds
    statusBar: 'dark-content' as 'dark-content' | 'light-content',
  },
  dark: {
    // 🌙 THESE ARE THE DARK MODE EQUIVALENTS 🌙
    background: '#121212', // Deep dark background
    card: '#1E1E1E',       // Slightly lighter dark for tabs/cards
    text: '#ECEDEE',       // Light text for dark mode
    textSoft: '#888888',   // Muted text for dark mode
    primary: '#FF6B9D',    // Keep your signature pink in dark mode too!
    border: '#2C2C2C',     // Subtle dark border
    accent: '#F59E0B',     // Keep the secret dot color
    muted: '#9CA3AF',      // Secondary text
    input: '#2A2A2A',      // Text input backgrounds
    statusBar: 'light-content' as 'dark-content' | 'light-content',
  },
};
