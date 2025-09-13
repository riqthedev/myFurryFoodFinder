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

type LifeStageSelectorNavigationProp = NativeStackNavigationProp<RootStackParamList, 'LifeStage'>;

const { width } = Dimensions.get('window');

const lifeStages = [
  {
    id: 'Birth to 12 Months',
    title: 'Birth to 12 Months',
    subtitle: 'Puppy',
    description: 'Growing puppies need special nutrition for healthy development',
    icon: '🐕‍🦺',
    color: 'primary',
    details: 'High protein, DHA for brain development, calcium for bones'
  },
  {
    id: '12 Months to 7 Years',
    title: '12 Months to 7 Years',
    subtitle: 'Adult',
    description: 'Adult dogs need balanced nutrition to maintain health and energy',
    icon: '🐕',
    color: 'secondary',
    details: 'Balanced protein, essential vitamins, joint support'
  },
  {
    id: '7 Years and Up',
    title: '7 Years and Up',
    subtitle: 'Senior',
    description: 'Senior dogs benefit from specialized formulas for aging needs',
    icon: '🐕‍🦺',
    color: 'green',
    details: 'Lower calories, joint health, easy digestion'
  }
];

export function LifeStageSelector() {
  const navigation = useNavigation<LifeStageSelectorNavigationProp>();
  const { resetIdleTimer } = useKiosk();
  const [selectedLifeStage, setSelectedLifeStage] = React.useState<string | null>(null);

  const handleLifeStageSelect = (lifeStage: string) => {
    resetIdleTimer();
    setSelectedLifeStage(lifeStage);
  };

  const handleContinue = () => {
    resetIdleTimer();
    navigation.navigate('FoodType');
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
            accessibilityLabel="Go back to breed selection"
            accessibilityHint="Tap to return to the breed selection screen"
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
            How old is your dog?
          </Text>
          <Text style={[typography.welcomeSubtitle, styles.subtitle]}>
            Select your dog's life stage to get age-appropriate recommendations
          </Text>
        </View>

        {/* Life Stage Options */}
        <View style={styles.optionsContainer}>
            {lifeStages.map((stage) => (
            <TouchableOpacity
              key={stage.id}
              style={[
                styles.lifeStageCard,
                selectedLifeStage === stage.id && styles.selectedCard,
                stage.color === 'primary' && styles.primaryCard,
                stage.color === 'secondary' && styles.secondaryCard,
                stage.color === 'green' && styles.greenCard,
              ]}
              onPress={() => handleLifeStageSelect(stage.id)}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={`Select ${stage.subtitle} life stage`}
              accessibilityHint={`Tap to select ${stage.title} for your dog`}
            >
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>{stage.icon}</Text>
              </View>
              
              <View style={styles.content}>
                <Text style={[typography.screenTitle, styles.cardTitle]}>
                      {stage.title}
                </Text>
                <Text style={[typography.welcomeSubtitle, styles.cardSubtitle]}>
                      {stage.subtitle}
                </Text>
                <Text style={[typography.adminText, styles.description]}>
                      {stage.description}
                </Text>
                <Text style={[typography.helperText, styles.details]}>
                        {stage.details}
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
            disabled={!selectedLifeStage}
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
  lifeStageCard: {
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
  greenCard: {
    borderColor: tokens.colors.success,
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