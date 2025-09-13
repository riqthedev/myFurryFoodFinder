import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { tokens } from '../theme/tokens';
import { typography } from '../theme/typography';
import { PrimaryButton } from '../components/PrimaryButton';
import { SearchableDropdown } from '../components/SearchableDropdown';
import { useKiosk } from '../kiosk/KioskProvider';
import { RootStackParamList } from '../navigation';

type FoodIntolerancesSelectorNavigationProp = NativeStackNavigationProp<RootStackParamList, 'FoodIntolerances'>;

const { width } = Dimensions.get('window');

const commonIntolerances = [
  'Chicken',
  'Beef',
  'Lamb',
  'Fish',
  'Dairy',
  'Eggs',
  'Wheat',
  'Corn',
  'Soy',
  'Rice',
  'Potato',
  'Sweet Potato',
  'Peas',
  'Carrots',
  'Tomatoes',
  'Artificial Preservatives',
  'Artificial Colors',
  'Artificial Flavors',
  'Gluten',
  'Grain-Free',
  'High Protein',
  'Low Fat',
  'Limited Ingredient',
  'Novel Protein',
  'Hydrolyzed Protein',
];

export function FoodIntolerancesSelector() {
  const navigation = useNavigation<FoodIntolerancesSelectorNavigationProp>();
  const { resetIdleTimer } = useKiosk();
  const [selectedIntolerances, setSelectedIntolerances] = React.useState<string[]>([]);

  const handleIntoleranceChange = (intolerances: string[]) => {
    resetIdleTimer();
    setSelectedIntolerances(intolerances);
  };

  const handleContinue = () => {
    resetIdleTimer();
    navigation.navigate('Results');
  };

  const handleBack = () => {
    resetIdleTimer();
    navigation.goBack();
  };

  const handleSkip = () => {
    resetIdleTimer();
    navigation.navigate('Results');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScrollBeginDrag={() => resetIdleTimer()}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Go back to food type selection"
            accessibilityHint="Tap to return to the food type selection screen"
            hitSlop={{
              top: tokens.kiosk.hitSlop,
              right: tokens.kiosk.hitSlop,
              bottom: tokens.kiosk.hitSlop,
              left: tokens.kiosk.hitSlop,
            }}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={[typography.screenTitle, styles.title]}>
            Any food intolerances?
          </Text>
          <Text style={[typography.welcomeSubtitle, styles.subtitle]}>
            Select any ingredients or foods your dog should avoid
          </Text>
        </View>

        {/* Intolerances Selection */}
        <View style={styles.selectionContainer}>
          <Text style={[typography.adminText, styles.instructionText]}>
            Search and select any food intolerances or ingredients to avoid:
          </Text>
          
          <SearchableDropdown
            options={commonIntolerances}
            selectedItems={selectedIntolerances}
            onSelectionChange={handleIntoleranceChange}
            placeholder="Select food intolerances..."
            searchPlaceholder="Search intolerances..."
            style={styles.dropdown}
          />

          {selectedIntolerances.length > 0 && (
            <View style={styles.selectedContainer}>
              <Text style={[typography.adminText, styles.selectedLabel]}>
                Selected intolerances:
              </Text>
              <View style={styles.selectedTagsContainer}>
                {selectedIntolerances.map((intolerance, index) => (
                  <View key={index} style={styles.selectedTag}>
                    <Text style={[typography.helperText, styles.selectedTagText]}>
                      {intolerance}
                    </Text>
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => {
                        const newSelection = selectedIntolerances.filter(item => item !== intolerance);
                        setSelectedIntolerances(newSelection);
                        resetIdleTimer();
                      }}
                      accessibilityRole="button"
                      accessibilityLabel={`Remove ${intolerance}`}
                      accessibilityHint="Tap to remove this intolerance"
                    >
                      <Text style={styles.removeButtonText}>×</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={handleSkip}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Skip intolerances selection"
            accessibilityHint="Tap to skip intolerances selection and continue"
          >
            <Text style={[typography.adminText, styles.skipButtonText]}>
              Skip this step
            </Text>
          </TouchableOpacity>
          
          <PrimaryButton
            title="Next"
            onPress={handleContinue}
            style={styles.continueButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: tokens.spacing.xl,
    paddingVertical: tokens.spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: tokens.spacing.xl,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 0,
    paddingVertical: tokens.spacing.sm,
    paddingHorizontal: tokens.spacing.md,
    borderRadius: tokens.radii.md,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    ...tokens.shadow.soft,
  },
  backButtonText: {
    fontSize: tokens.size.button,
    fontWeight: tokens.weight.medium as any,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: tokens.spacing.md,
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: width - tokens.spacing.xl * 2,
    lineHeight: tokens.lineHeight.subtitle,
  },
  selectionContainer: {
    marginBottom: tokens.spacing.xl,
  },
  instructionText: {
    marginBottom: tokens.spacing.md,
    color: tokens.colors.textSecondary,
    textAlign: 'center',
  },
  dropdown: {
    marginBottom: tokens.spacing.lg,
  },
  selectedContainer: {
    marginTop: tokens.spacing.md,
  },
  selectedLabel: {
    marginBottom: tokens.spacing.sm,
    color: tokens.colors.textPrimary,
    fontWeight: tokens.weight.semibold as any,
  },
  selectedTagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: tokens.spacing.sm,
  },
  selectedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tokens.colors.accentMuted,
    borderWidth: 1,
    borderColor: tokens.colors.accent,
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xs,
  },
  selectedTagText: {
    color: tokens.colors.accent,
    marginRight: tokens.spacing.xs,
  },
  removeButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: tokens.colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: tokens.colors.surface,
    fontSize: 14,
    fontWeight: 'bold',
  },
  buttonContainer: {
    alignItems: 'center',
    gap: tokens.spacing.md,
  },
  skipButton: {
    paddingVertical: tokens.spacing.sm,
    paddingHorizontal: tokens.spacing.lg,
  },
  skipButtonText: {
    color: tokens.colors.textSecondary,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  continueButton: {
    minWidth: 200,
  },
});
