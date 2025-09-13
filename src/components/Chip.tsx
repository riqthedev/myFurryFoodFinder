import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { tokens } from '../theme/tokens';
import { typography } from '../theme/typography';

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected,
  onPress,
  disabled = false,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        selected && styles.chipSelected,
        disabled && styles.chipDisabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={`${selected ? 'Selected' : 'Unselected'} ${label} breed`}
      accessibilityState={{ selected, disabled }}
      accessibilityHint={`Tap to ${selected ? 'deselect' : 'select'} ${label}`}
      hitSlop={{
        top: tokens.kiosk.hitSlop,
        right: tokens.kiosk.hitSlop,
        bottom: tokens.kiosk.hitSlop,
        left: tokens.kiosk.hitSlop,
      }}
    >
      <Text
        style={[
          selected ? typography.chipTextSelected : typography.chipText,
          disabled && styles.textDisabled,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingVertical: tokens.spacing.xs,
    paddingHorizontal: tokens.spacing.sm,
    borderRadius: tokens.radii.pill,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: tokens.kiosk.minTouchTarget,
    minWidth: 60,
    ...tokens.shadow.soft,
  },
  chipSelected: {
    backgroundColor: tokens.colors.accent,
    borderColor: tokens.colors.accent,
    ...tokens.shadow.medium,
  },
  chipDisabled: {
    opacity: 0.5,
    backgroundColor: tokens.colors.border,
  },
  textDisabled: {
    color: tokens.colors.textSecondary,
  },
});
