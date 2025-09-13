import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { tokens } from '../theme/tokens';
import { typography } from '../theme/typography';

interface SegmentControlProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  style?: ViewStyle;
}

export const SegmentControl: React.FC<SegmentControlProps> = ({
  options,
  value,
  onChange,
  style,
}) => {
  return (
    <View
      style={[styles.container, style]}
      accessibilityRole="tablist"
      accessibilityLabel="Breed type selection"
    >
      {options.map((option) => {
        const isSelected = value === option;
        return (
          <TouchableOpacity
            key={option}
            style={[
              styles.segment,
              isSelected && styles.segmentActive,
            ]}
            onPress={() => onChange(option)}
            activeOpacity={0.8}
            accessibilityRole="tab"
            accessibilityLabel={`${option} breed type`}
            accessibilityState={{ selected: isSelected }}
            accessibilityHint={`Select ${option} breed type`}
            hitSlop={{
              top: tokens.kiosk.hitSlop,
              right: tokens.kiosk.hitSlop,
              bottom: tokens.kiosk.hitSlop,
              left: tokens.kiosk.hitSlop,
            }}
          >
            <Text
              style={[
                typography.segmentLabel,
                isSelected ? styles.textActive : styles.textInactive,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radii.pill,
    padding: tokens.spacing.xs,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    ...tokens.shadow.soft,
  },
  segment: {
    flex: 1,
    paddingVertical: tokens.spacing.sm,
    paddingHorizontal: tokens.spacing.md,
    borderRadius: tokens.radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: tokens.kiosk.minTouchTarget,
  },
  segmentActive: {
    backgroundColor: tokens.colors.accent,
    ...tokens.shadow.soft,
  },
  textActive: {
    color: tokens.colors.surface,
  },
  textInactive: {
    color: tokens.colors.textPrimary,
  },
});
