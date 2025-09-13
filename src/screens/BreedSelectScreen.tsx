import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { tokens } from '../theme/tokens';
import { typography } from '../theme/typography';
import { SegmentControl } from '../components/SegmentControl';
import { Chip } from '../components/Chip';
import { PrimaryButton } from '../components/PrimaryButton';
import { useBreedSelection } from '../hooks/useBreedSelection';
import { useKiosk } from '../kiosk/KioskProvider';
import { useImmersiveMode } from '../kiosk/useImmersiveMode';
import { RootStackParamList } from '../navigation';

type BreedSelectScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'BreedSelect'>;

const { width } = Dimensions.get('window');


// Sample breed data - matches the mockup exactly
const BREEDS = [
  'Akita',
  'American Staffordshire Terrier',
  'American Terrier (Pit Bull)',
  'Australian Cattle Dog',
  'Australian Shepherd',
  'Basset Hound',
  'Beagle',
  'Belgian Malinois',
  'Bernese Mountain Dog',
  'Bichon Frise',
  'Bloodhound',
  'Border Collie',
  'Boston Terrier',
  'Boxer',
  'Brittany Spaniel',
  'Brussels Griffon',
  'Bull Terrier',
  'Bulldog',
  'Bullmastiff',
  'Cane Corso',
  'Cavalier King Charles Spaniel',
  'Chesapeake Bay Retriever',
  'Chihuahua',
  'Chinese Shar-Pei',
  'Chow Chow',
];

export const BreedSelectScreen: React.FC = () => {
  const navigation = useNavigation<BreedSelectScreenNavigationProp>();
  const { resetIdleTimer, isIdle } = useKiosk();
  const {
    mode,
    selectedBreeds,
    setMode,
    toggleBreed,
    isValidSelection,
    canSelectMore,
    maxSelections,
  } = useBreedSelection();

  // Use immersive mode for kiosk
  useImmersiveMode();

  // Handle idle timeout - reset navigation if app becomes idle
  useEffect(() => {
    if (isIdle) {
      // Reset navigation to Welcome screen
      navigation.reset({
        index: 0,
        routes: [{ name: 'Welcome' as never }],
      });
    }
  }, [isIdle, navigation]);

  // Shake animation for invalid selection feedback
  const shakeAnim = new Animated.Value(0);

  const handleContinue = () => {
    resetIdleTimer();
    navigation.navigate('LifeStage');
  };

  const handleBreedToggle = (breed: string) => {
    resetIdleTimer();
    
    if (!canSelectMore && !selectedBreeds.includes(breed)) {
      // Show shake feedback for invalid selection
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: 10,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: -10,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 10,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
      return;
    }
    
    toggleBreed(breed);
  };

  const handleModeChange = (value: string) => {
    resetIdleTimer();
    setMode(value.toLowerCase() as 'purebred' | 'crossbreed');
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
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={16}
        bounces={true}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Go back to home screen"
            accessibilityHint="Tap to return to the home screen"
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
            Select Breed
          </Text>
        </View>

        {/* Segment Control */}
        <View style={styles.segmentContainer}>
          <SegmentControl
            options={['Purebred', 'Crossbreed']}
            value={mode === 'purebred' ? 'Purebred' : 'Crossbreed'}
            onChange={handleModeChange}
            style={styles.segmentControl}
          />
        </View>

        {/* Helper Text - only show for Crossbreed */}
        {mode === 'crossbreed' && (
          <View style={styles.helperContainer}>
            <Text style={[typography.helperText, styles.helperText]}>
              (SELECT 2 OF THE MOST DOMINATE GENE)
            </Text>
          </View>
        )}

        {/* Breed Selection */}
        <View style={styles.breedContainer}>
          <Animated.View 
            style={[
              styles.breedGrid,
              { transform: [{ translateX: shakeAnim }] }
            ]}
          >
            {BREEDS.map((breed) => (
              <Chip
                key={breed}
                label={breed}
                selected={selectedBreeds.includes(breed)}
                onPress={() => handleBreedToggle(breed)}
                disabled={!canSelectMore && !selectedBreeds.includes(breed)}
                style={styles.breedChip}
              />
            ))}
          </Animated.View>
        </View>

        {/* Continue Button */}
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Next"
            onPress={handleContinue}
            disabled={!isValidSelection}
            style={styles.continueButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  scrollContent: {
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
  },
  segmentContainer: {
    alignItems: 'center',
    marginBottom: tokens.spacing.lg,
  },
  segmentControl: {
    width: '100%',
    maxWidth: 300,
  },
  helperContainer: {
    marginBottom: tokens.spacing.lg,
    paddingHorizontal: tokens.spacing.md,
  },
  helperText: {
    textAlign: 'left',
    color: tokens.colors.textSecondary,
  },
  breedContainer: {
    marginBottom: tokens.spacing.xl,
  },
  breedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: tokens.spacing.sm,
  },
  breedChip: {
    flex: 0,
    width: (width - tokens.spacing.xl * 2 - tokens.spacing.sm * 2) / 3, // 3 columns instead of 2
    marginBottom: tokens.spacing.sm,
  },
  buttonContainer: {
    alignItems: 'center',
    paddingBottom: tokens.spacing.xl,
  },
  continueButton: {
    width: '100%',
    maxWidth: 280,
  },
});
