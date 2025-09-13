import { StyleSheet } from 'react-native';
import { tokens } from './tokens';

export const typography = StyleSheet.create({
  // Welcome Screen Typography
  welcomeTitle: {
    fontSize: tokens.size.title,
    fontWeight: tokens.weight.bold,
    color: tokens.colors.accent,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.caps,
    lineHeight: tokens.lineHeight.title,
    textTransform: 'uppercase',
  },
  welcomeSubtitle: {
    fontSize: tokens.size.subtitle,
    fontWeight: tokens.weight.regular,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.caps,
    lineHeight: tokens.lineHeight.subtitle,
    textTransform: 'uppercase',
  },
  welcomeCTA: {
    fontSize: tokens.size.subtitle,
    fontWeight: tokens.weight.bold,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.caps,
    lineHeight: tokens.lineHeight.subtitle,
    textTransform: 'uppercase',
  },

  // Breed Select Screen Typography
  screenTitle: {
    fontSize: tokens.size.title,
    fontWeight: tokens.weight.bold,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.normal,
    lineHeight: tokens.lineHeight.title,
  },
  segmentLabel: {
    fontSize: tokens.size.segment,
    fontWeight: tokens.weight.semibold,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.normal,
    lineHeight: tokens.lineHeight.segment,
  },
  helperText: {
    fontSize: tokens.size.helper,
    fontWeight: tokens.weight.regular,
    color: tokens.colors.textSecondary,
    textAlign: 'left',
    letterSpacing: tokens.letterSpacing.normal,
    lineHeight: tokens.lineHeight.helper,
    fontStyle: 'italic',
  },

  // Button Typography
  buttonLabel: {
    fontSize: tokens.size.button,
    fontWeight: tokens.weight.bold,
    color: tokens.colors.surface,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.caps,
    lineHeight: tokens.lineHeight.button,
    textTransform: 'uppercase',
  },

  // Chip Typography
  chipText: {
    fontSize: tokens.size.chip,
    fontWeight: tokens.weight.medium,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.normal,
    lineHeight: tokens.lineHeight.chip,
  },
  chipTextSelected: {
    fontSize: tokens.size.chip,
    fontWeight: tokens.weight.medium,
    color: tokens.colors.surface,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.normal,
    lineHeight: tokens.lineHeight.chip,
  },

  // Admin Typography
  adminTitle: {
    fontSize: tokens.size.admin,
    fontWeight: tokens.weight.bold,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.normal,
    lineHeight: tokens.lineHeight.admin,
  },
  adminText: {
    fontSize: tokens.size.admin,
    fontWeight: tokens.weight.regular,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.normal,
    lineHeight: tokens.lineHeight.admin,
  },
  adminButton: {
    fontSize: tokens.size.admin,
    fontWeight: tokens.weight.semibold,
    color: tokens.colors.accent,
    textAlign: 'center',
    letterSpacing: tokens.letterSpacing.normal,
    lineHeight: tokens.lineHeight.admin,
  },
});
