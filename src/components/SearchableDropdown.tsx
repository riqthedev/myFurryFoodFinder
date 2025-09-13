import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { tokens } from '../theme/tokens';
import { typography } from '../theme/typography';

interface SearchableDropdownProps {
  options: string[];
  selectedItems: string[];
  onSelectionChange: (items: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  maxSelections?: number;
  style?: any;
}

const { width } = Dimensions.get('window');

export function SearchableDropdown({
  options,
  selectedItems,
  onSelectionChange,
  placeholder = 'Select items...',
  searchPlaceholder = 'Search...',
  maxSelections,
  style,
}: SearchableDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredOptions(options);
    } else {
      const filtered = options.filter(option =>
        option.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredOptions(filtered);
    }
  }, [searchQuery, options]);

  const handleToggleItem = (item: string) => {
    const isSelected = selectedItems.includes(item);
    let newSelection: string[];

    if (isSelected) {
      // Remove item
      newSelection = selectedItems.filter(selected => selected !== item);
    } else {
      // Add item (check max selections)
      if (maxSelections && selectedItems.length >= maxSelections) {
        return; // Don't add if at max
      }
      newSelection = [...selectedItems, item];
    }

    onSelectionChange(newSelection);
  };

  const handleToggleDropdown = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setSearchQuery('');
    }
  };

  const getDisplayText = () => {
    if (selectedItems.length === 0) {
      return placeholder;
    } else if (selectedItems.length === 1) {
      return selectedItems[0];
    } else {
      return `${selectedItems.length} items selected`;
    }
  };

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={[
          styles.dropdownButton,
          isOpen && styles.dropdownButtonOpen,
        ]}
        onPress={handleToggleDropdown}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={isOpen ? 'Close dropdown' : 'Open dropdown'}
        accessibilityHint={`Tap to ${isOpen ? 'close' : 'open'} the selection list`}
      >
        <Text style={[
          typography.adminText,
          styles.buttonText,
          selectedItems.length === 0 && styles.placeholderText,
        ]}>
          {getDisplayText()}
        </Text>
        <Text style={styles.arrow}>
          {isOpen ? '▲' : '▼'}
        </Text>
      </TouchableOpacity>

      {isOpen && (
        <View style={styles.dropdownContent}>
          <View style={styles.searchContainer}>
            <TextInput
              style={[typography.adminText, styles.searchInput]}
              placeholder={searchPlaceholder}
              placeholderTextColor={tokens.colors.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus={true}
              accessibilityLabel="Search intolerances"
              accessibilityHint="Type to filter the list of food intolerances"
            />
          </View>

          <ScrollView
            style={styles.optionsList}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => {
                const isSelected = selectedItems.includes(option);
                const isDisabled = !isSelected && maxSelections && selectedItems.length >= maxSelections;

                return (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.optionItem,
                      isSelected && styles.optionItemSelected,
                      isDisabled && styles.optionItemDisabled,
                    ]}
                    onPress={() => handleToggleItem(option)}
                    disabled={isDisabled}
                    activeOpacity={0.8}
                    accessibilityRole="checkbox"
                    accessibilityLabel={`${option} intolerance`}
                    accessibilityState={{ checked: isSelected }}
                    accessibilityHint={isSelected ? 'Tap to remove' : 'Tap to add'}
                  >
                    <Text style={[
                      typography.adminText,
                      styles.optionText,
                      isSelected && styles.optionTextSelected,
                      isDisabled && styles.optionTextDisabled,
                    ]}>
                      {option}
                    </Text>
                    {isSelected && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                  </TouchableOpacity>
                );
              })
            ) : (
              <View style={styles.noResultsContainer}>
                <Text style={[typography.adminText, styles.noResultsText]}>
                  No intolerances found matching "{searchQuery}"
                </Text>
              </View>
            )}
          </ScrollView>

          {maxSelections && (
            <View style={styles.selectionInfo}>
              <Text style={[typography.helperText, styles.selectionInfoText]}>
                {selectedItems.length} of {maxSelections} selected
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 1000,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: tokens.colors.surface,
    borderWidth: 2,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radii.md,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm,
    minHeight: 48,
    ...tokens.shadow.soft,
  },
  dropdownButtonOpen: {
    borderColor: tokens.colors.accent,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  buttonText: {
    flex: 1,
    color: tokens.colors.textPrimary,
  },
  placeholderText: {
    color: tokens.colors.textSecondary,
  },
  arrow: {
    fontSize: 12,
    color: tokens.colors.textSecondary,
    marginLeft: tokens.spacing.sm,
  },
  dropdownContent: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: tokens.colors.surface,
    borderWidth: 2,
    borderColor: tokens.colors.accent,
    borderTopWidth: 0,
    borderBottomLeftRadius: tokens.radii.md,
    borderBottomRightRadius: tokens.radii.md,
    maxHeight: 300,
    ...tokens.shadow.medium,
  },
  searchContainer: {
    padding: tokens.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: tokens.colors.border,
  },
  searchInput: {
    backgroundColor: tokens.colors.background,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xs,
    fontSize: tokens.size.admin,
    color: tokens.colors.textPrimary,
  },
  optionsList: {
    maxHeight: 200,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: tokens.colors.border,
  },
  optionItemSelected: {
    backgroundColor: tokens.colors.accentMuted,
  },
  optionItemDisabled: {
    backgroundColor: tokens.colors.background,
    opacity: 0.5,
  },
  optionText: {
    flex: 1,
    color: tokens.colors.textPrimary,
  },
  optionTextSelected: {
    color: tokens.colors.accent,
    fontWeight: tokens.weight.semibold as any,
  },
  optionTextDisabled: {
    color: tokens.colors.textSecondary,
  },
  checkmark: {
    fontSize: 16,
    color: tokens.colors.accent,
    fontWeight: 'bold',
  },
  noResultsContainer: {
    padding: tokens.spacing.lg,
    alignItems: 'center',
  },
  noResultsText: {
    color: tokens.colors.textSecondary,
    textAlign: 'center',
  },
  selectionInfo: {
    padding: tokens.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: tokens.colors.border,
    backgroundColor: tokens.colors.background,
  },
  selectionInfoText: {
    textAlign: 'center',
    color: tokens.colors.textSecondary,
  },
});
