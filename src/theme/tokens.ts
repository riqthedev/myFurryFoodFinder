import { Platform, PixelRatio } from 'react-native';

// Scale factor for tablet optimization
const scale = PixelRatio.getFontScale();

export const tokens = {
  colors: {
    background: '#FDFDFD',
    surface: '#FFFFFF',
    textPrimary: '#111111',
    textSecondary: '#4A4A4A',
    accent: '#E74C3C',           // Red from mockup
    accentMuted: '#FFE6E6',
    border: '#E6E6E6',
    error: '#D23C3C',
    success: '#67C23A',
    warning: '#E6A23C',
    // Logo colors
    logoRed: '#E74C3C',
    logoOrange: '#FFB366',
    logoBrown: '#CC6633',
    logoWhite: '#FFFFFF',
    logoBlack: '#000000',
    // Kiosk specific
    kioskOverlay: 'rgba(0, 0, 0, 0.8)',
    kioskModal: '#FFFFFF',
    kioskDim: 'rgba(255, 255, 255, 0.7)',
  },
  spacing: { 
    xs: 4 * scale, 
    sm: 8 * scale, 
    md: 12 * scale, 
    lg: 16 * scale, 
    xl: 24 * scale, 
    '2xl': 32 * scale, 
    '3xl': 40 * scale,
    '4xl': 48 * scale,
    '5xl': 64 * scale,
    '6xl': 80 * scale,
  },
  radii: { 
    sm: 8 * scale, 
    md: 12 * scale, 
    lg: 16 * scale, 
    xl: 20 * scale,
    pill: 999 
  },
  fonts: { 
    family: Platform.select({ 
      ios: 'System', 
      android: 'System' 
    }) 
  },
  size: {
    title: Math.round(32 * scale),       // Large title for "MY FURRY FRIEND FOOD FINDER"
    subtitle: Math.round(18 * scale),    // Subtitle size
    helper: Math.round(14 * scale),      // Helper text size
    button: Math.round(18 * scale),      // Button text size
    segment: Math.round(14 * scale),     // Segment control text - smaller for better fit
    chip: Math.round(12 * scale),        // Chip text size - smaller for better fit
    admin: Math.round(16 * scale),       // Admin text size
  },
  weight: { 
    regular: '400', 
    medium: '500', 
    semibold: '600', 
    bold: '700' 
  },
  letterSpacing: { 
    caps: 1.2 * scale,       // Increased for all-caps text
    normal: 0 
  },
  lineHeight: { 
    title: Math.round(38 * scale),       // Comfortable line height for title
    subtitle: Math.round(24 * scale),    // Multi-line subtitle
    helper: Math.round(18 * scale),      // Helper text
    button: Math.round(22 * scale),      // Button text
    segment: Math.round(18 * scale),     // Segment text - smaller line height
    chip: Math.round(16 * scale),        // Chip text - smaller line height
    admin: Math.round(20 * scale),       // Admin text
  },
  shadow: { 
    soft: { 
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    medium: {
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
    },
    strong: {
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
    }
  },
  // Kiosk specific
  kiosk: {
    idleTimeout: 60000, // 60 seconds
    minTouchTarget: 56 * scale, // 56dp minimum
    hitSlop: 10 * scale,
    adminUnlockDelay: 3000, // 3 seconds long press
    pulseDuration: 2000, // 2 seconds pulse animation
  }
};
