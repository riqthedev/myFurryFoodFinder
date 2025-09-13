import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { tokens } from '../theme/tokens';
import { typography } from '../theme/typography';
import { PrimaryButton } from '../components/PrimaryButton';
import { FoodCard } from '../components/Card';
import { useKiosk } from '../kiosk/KioskProvider';
import { RootStackParamList } from '../navigation';
import foodRecommendations from '../data/foodRecommendations.json';

type ResultsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Results'>;

const { width } = Dimensions.get('window');

// Mock data for demonstration - in a real app, this would come from navigation params or context
const mockSelectedBreeds = ['Golden Retriever', 'Labrador'];
const mockLifeStage = '12 Months to 7 Years';

export function ResultsScreen() {
  const navigation = useNavigation<ResultsScreenNavigationProp>();
  const { resetIdleTimer } = useKiosk();

  const matchedFoods = useMemo(() => {
    if (!mockSelectedBreeds.length || !mockLifeStage) return [];

    return foodRecommendations.filter(food => {
      // Check if food matches the life stage
      const lifeStageMatch = food.lifeStage === mockLifeStage;
      
      // Check if food matches any of the selected breeds
      const breedMatch = mockSelectedBreeds.some(breed => 
        food.breeds.includes(breed)
      );
      
      return lifeStageMatch && breedMatch;
    });
  }, [mockSelectedBreeds, mockLifeStage]);

  const handleStartOver = () => {
    resetIdleTimer();
    navigation.navigate('Welcome');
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
            Recommended Food
          </Text>
          <Text style={[typography.welcomeSubtitle, styles.subtitle]}>
            Perfect matches for your {mockSelectedBreeds.join(' & ')} ({mockLifeStage})
          </Text>
        </View>

        {/* Results */}
        <View style={styles.resultsContainer}>
        {matchedFoods.length > 0 ? (
            <>
              <Text style={[typography.adminText, styles.resultsCount]}>
                Found {matchedFoods.length} perfect match{matchedFoods.length !== 1 ? 'es' : ''} for your dog!
              </Text>
              
              <View style={styles.foodCardsContainer}>
                {matchedFoods.map((food, index) => (
                  <View key={food.id} style={styles.foodCard}>
                    <View style={styles.foodCardContent}>
                      <Text style={[typography.screenTitle, styles.foodName]}>
                        {food.name}
                      </Text>
                      <Text style={[typography.adminText, styles.foodBrand]}>
                        {food.price} • {food.size}
                      </Text>
                      <Text style={[typography.helperText, styles.foodDescription]}>
                        {food.description}
                      </Text>
                      
                      <View style={styles.foodDetails}>
                        <View style={styles.detailItem}>
                          <Text style={[typography.adminText, styles.detailLabel]}>
                            Life Stage:
                          </Text>
                          <Text style={[typography.adminText, styles.detailValue]}>
                            {food.lifeStage}
                          </Text>
                        </View>
                        
                        <View style={styles.detailItem}>
                          <Text style={[typography.adminText, styles.detailLabel]}>
                            Suitable Breeds:
                          </Text>
                          <Text style={[typography.adminText, styles.detailValue]}>
                            {food.breeds.join(', ')}
                          </Text>
                        </View>
                        
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            </>
          ) : (
            <View style={styles.noResultsContainer}>
              <Text style={[typography.screenTitle, styles.noResultsTitle]}>
                No Perfect Matches Found
              </Text>
              <Text style={[typography.adminText, styles.noResultsText]}>
                We couldn't find exact matches for your selection, but don't worry! 
                Try adjusting your breed selection or life stage.
              </Text>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Start Over"
            onPress={handleStartOver}
            style={styles.startOverButton}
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
  resultsContainer: {
    marginBottom: tokens.spacing.xl,
  },
  resultsCount: {
    textAlign: 'center',
    marginBottom: tokens.spacing.lg,
    color: tokens.colors.textSecondary,
  },
  foodCardsContainer: {
    gap: tokens.spacing.lg,
  },
  foodCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radii.lg,
    marginBottom: tokens.spacing.lg,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    ...tokens.shadow.medium,
  },
  foodCardContent: {
    padding: tokens.spacing.lg,
  },
  foodName: {
    marginBottom: tokens.spacing.xs,
    color: tokens.colors.accent,
  },
  foodBrand: {
    marginBottom: tokens.spacing.sm,
    color: tokens.colors.textSecondary,
    fontStyle: 'italic',
  },
  foodDescription: {
    marginBottom: tokens.spacing.lg,
    lineHeight: tokens.lineHeight.admin,
  },
  foodDetails: {
    gap: tokens.spacing.sm,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailLabel: {
    fontWeight: tokens.weight.semibold as any,
    color: tokens.colors.textPrimary,
    minWidth: 120,
  },
  detailValue: {
    flex: 1,
    color: tokens.colors.textSecondary,
  },
  noResultsContainer: {
    alignItems: 'center',
    paddingVertical: tokens.spacing['2xl'],
  },
  noResultsTitle: {
    textAlign: 'center',
    marginBottom: tokens.spacing.lg,
    color: tokens.colors.textSecondary,
  },
  noResultsText: {
    textAlign: 'center',
    maxWidth: width - tokens.spacing.xl * 2,
    lineHeight: tokens.lineHeight.admin,
    color: tokens.colors.textSecondary,
  },
  buttonContainer: {
    alignItems: 'center',
  },
  startOverButton: {
    minWidth: 200,
  },
});