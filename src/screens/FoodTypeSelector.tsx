import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { tokens } from '../theme/tokens';
import { typography } from '../theme/typography';
import { PrimaryButton } from '../components/PrimaryButton';
import { useKiosk } from '../kiosk/KioskProvider';
import { RootStackParamList } from '../navigation';

type FoodTypeSelectorNavigationProp = NativeStackNavigationProp<RootStackParamList, 'FoodType'>;

const { width } = Dimensions.get('window');

const foodTypes = [
  {
    id: 'dry',
    title: 'Dry Food',
    subtitle: 'Kibble',
    description: 'Convenient, economical, and helps keep teeth clean',
    icon: '🥣',
    color: 'primary',
    details: 'Long shelf life, easy to measure, promotes dental health'
  },
  {
    id: 'wet',
    title: 'Wet Food',
    subtitle: 'Canned',
    description: 'Higher moisture content and often more palatable',
    icon: '🥫',
    color: 'secondary',
    details: 'Great for hydration, softer texture, rich in flavor'
  }
];

export function FoodTypeSelector() {
  const navigation = useNavigation<FoodTypeSelectorNavigationProp>();
  const { resetIdleTimer } = useKiosk();
  const [selectedFoodType, setSelectedFoodType] = React.useState<string | null>(null);

  const handleFoodTypeSelect = (foodType: string) => {
    resetIdleTimer();
    setSelectedFoodType(foodType);
  };

  const handleContinue = () => {
    resetIdleTimer();
    navigation.navigate('FoodIntolerances');
  };

  const handleBack = () => {
    resetIdleTimer();
    navigation.goBack();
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
            accessibilityLabel="Go back to life stage selection"
            accessibilityHint="Tap to return to the life stage selection screen"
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
            What type of food do you prefer?
          </Text>
          <Text style={[typography.welcomeSubtitle, styles.subtitle]}>
            Choose between dry kibble or wet canned food for your dog
          </Text>
        </View>

        {/* Food Type Options */}
        <View style={styles.optionsContainer}>
          {foodTypes.map((foodType) => (
            <TouchableOpacity
              key={foodType.id}
              style={[
                styles.foodTypeCard,
                selectedFoodType === foodType.id && styles.selectedCard,
                foodType.color === 'primary' && styles.primaryCard,
                foodType.color === 'secondary' && styles.secondaryCard,
              ]}
              onPress={() => handleFoodTypeSelect(foodType.id)}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={`Select ${foodType.subtitle} food type`}
              accessibilityHint={`Tap to select ${foodType.title} for your dog`}
            >
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>{foodType.icon}</Text>
              </View>
              
              <View style={styles.content}>
                <Text style={[typography.screenTitle, styles.cardTitle]}>
                  {foodType.title}
                </Text>
                <Text style={[typography.welcomeSubtitle, styles.cardSubtitle]}>
                  {foodType.subtitle}
                </Text>
                <Text style={[typography.adminText, styles.description]}>
                  {foodType.description}
                </Text>
                <Text style={[typography.helperText, styles.details]}>
                  {foodType.details}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Continue Button */}
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Next"
            onPress={handleContinue}
            disabled={!selectedFoodType}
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
  optionsContainer: {
    marginBottom: tokens.spacing.xl,
  },
  foodTypeCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.lg,
    marginBottom: tokens.spacing.lg,
    borderWidth: 2,
    borderColor: tokens.colors.border,
    ...tokens.shadow.medium,
  },
  selectedCard: {
    borderColor: tokens.colors.accent,
    backgroundColor: tokens.colors.accentMuted,
  },
  primaryCard: {
    borderColor: tokens.colors.accent,
  },
  secondaryCard: {
    borderColor: tokens.colors.accent,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: tokens.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: tokens.spacing.md,
  },
  icon: {
    fontSize: 32,
  },
  content: {
    alignItems: 'center',
  },
  cardTitle: {
    textAlign: 'center',
    marginBottom: tokens.spacing.xs,
  },
  cardSubtitle: {
    textAlign: 'center',
    marginBottom: tokens.spacing.sm,
    color: tokens.colors.textSecondary,
  },
  description: {
    textAlign: 'center',
    marginBottom: tokens.spacing.sm,
    lineHeight: tokens.lineHeight.admin,
  },
  details: {
    textAlign: 'center',
    color: tokens.colors.textSecondary,
    fontStyle: 'italic',
  },
  buttonContainer: {
    alignItems: 'center',
  },
  continueButton: {
    minWidth: 200,
  },
});
