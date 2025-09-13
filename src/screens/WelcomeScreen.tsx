import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { tokens } from '../theme/tokens';
import { typography } from '../theme/typography';
import { PrimaryButton } from '../components/PrimaryButton';
import { AdminPanel } from '../kiosk/AdminPanel';
import { useKiosk } from '../kiosk/KioskProvider';
import { useImmersiveMode } from '../kiosk/useImmersiveMode';
import { RootStackParamList } from '../navigation';

type WelcomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;

const { width } = Dimensions.get('window');

export const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation<WelcomeScreenNavigationProp>();
  const { resetIdleTimer, isIdle } = useKiosk();
  const [adminPanelVisible, setAdminPanelVisible] = useState(false);
  
  // Use immersive mode for kiosk
  useImmersiveMode();

  // Handle idle timeout - reset navigation if app becomes idle
  useEffect(() => {
    if (isIdle) {
      // Reset navigation to this screen
      navigation.reset({
        index: 0,
        routes: [{ name: 'Welcome' as never }],
      });
    }
  }, [isIdle, navigation]);

  // Idle pulse animation
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: tokens.kiosk.pulseDuration,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: tokens.kiosk.pulseDuration,
          useNativeDriver: true,
        }),
      ])
    );

    pulseAnimation.start();

    return () => {
      pulseAnimation.stop();
    };
  }, [pulseAnim]);

  const handleGetStarted = () => {
    resetIdleTimer();
    navigation.navigate('BreedSelect');
  };

  const handleTitlePress = () => {
    resetIdleTimer();
  };

  const handleLongPress = () => {
    setAdminPanelVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        {/* Title with long press for admin */}
        <TouchableOpacity
          onPress={handleTitlePress}
          onLongPress={handleLongPress}
          activeOpacity={1}
          hitSlop={{
            top: tokens.kiosk.hitSlop,
            right: tokens.kiosk.hitSlop,
            bottom: tokens.kiosk.hitSlop,
            left: tokens.kiosk.hitSlop,
          }}
        >
          <Text style={[typography.welcomeTitle, styles.title]}>
            WELCOME TO MY FURRY FRIEND FOOD FINDER
          </Text>
        </TouchableOpacity>

        {/* Subtitle
        <Text style={[typography.welcomeSubtitle, styles.subtitle]}>
          LET'S FIND THE PERFECT FOOD FOR YOUR FURRY FRIEND BASED ON THEIR BREED AND AGE
        </Text> */}

        {/* CTA Hint */}
        <Text style={[typography.welcomeCTA, styles.ctaHint]}>
          TAP TO GET STARTED!
        </Text>

        {/* Start Button with pulse animation */}
        <Animated.View style={[styles.buttonContainer, { transform: [{ scale: pulseAnim }] }]}>
          <PrimaryButton
            title="START"
            onPress={handleGetStarted}
            style={styles.startButton}
          />
        </Animated.View>
      </View>

      {/* Admin Panel */}
      <AdminPanel
        visible={adminPanelVisible}
        onClose={() => setAdminPanelVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: tokens.spacing.xl,
    paddingVertical: tokens.spacing.xl,
  },
  title: {
    marginBottom: tokens.spacing.lg,
    textAlign: 'center',
    maxWidth: width - tokens.spacing.xl * 2,
  },
  subtitle: {
    marginBottom: tokens.spacing.xl,
    textAlign: 'center',
    maxWidth: width - tokens.spacing.xl * 2,
    lineHeight: tokens.lineHeight.subtitle,
  },
  ctaHint: {
    marginBottom: tokens.spacing.xl,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 280,
  },
  startButton: {
    width: '100%',
  },
}); 