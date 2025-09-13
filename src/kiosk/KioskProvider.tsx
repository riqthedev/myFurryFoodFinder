import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { BackHandler, Platform } from 'react-native';
import { tokens } from '../theme/tokens';

// Try to import expo-keep-awake, but make it optional
let KeepAwake: any = null;
try {
  KeepAwake = require('expo-keep-awake');
} catch (error) {
  console.warn('expo-keep-awake not available, keep-awake functionality disabled');
}

interface KioskContextType {
  isUnlocked: boolean;
  isIdle: boolean;
  idleTimeoutEnabled: boolean;
  unlockAdmin: (pin: string) => boolean;
  lockAdmin: () => void;
  resetIdleTimer: () => void;
  toggleIdleTimeout: () => void;
  exitApp: () => void;
  resetApp: () => void;
}

const KioskContext = createContext<KioskContextType | undefined>(undefined);

interface KioskProviderProps {
  children: React.ReactNode;
}

export const KioskProvider: React.FC<KioskProviderProps> = ({ children }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const [idleTimeoutEnabled, setIdleTimeoutEnabled] = useState(true);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Admin PIN - in production, this would come from environment variables
  const ADMIN_PIN = '0000';

  // Keep screen awake (only if expo-keep-awake is available)
  useEffect(() => {
    if (KeepAwake && KeepAwake.activate) {
      try {
        KeepAwake.activate();
        return () => {
          if (KeepAwake && KeepAwake.deactivate) {
            KeepAwake.deactivate();
          }
        };
      } catch (error) {
        console.warn('Failed to activate keep-awake:', error);
      }
    }
  }, []);

  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (isUnlocked) {
        // Allow back navigation when admin is unlocked
        return false;
      }
      // Prevent back navigation in kiosk mode
      return true;
    });

    return () => backHandler.remove();
  }, [isUnlocked]);

  // Reset idle timer
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }

    if (!idleTimeoutEnabled) return;

    idleTimerRef.current = setTimeout(() => {
      setIsIdle(true);
      // For now, just set idle state - navigation reset will be handled by the screens
      // TODO: Implement proper navigation reset through context or events
      setIsIdle(false);
    }, tokens.kiosk.idleTimeout);
  }, [idleTimeoutEnabled]);

  // Initial timer setup on mount
  useEffect(() => {
    resetIdleTimer();
  }, [idleTimeoutEnabled]); // Only depend on idleTimeoutEnabled, not resetIdleTimer

  // Unlock admin with PIN
  const unlockAdmin = useCallback((pin: string): boolean => {
    if (pin === ADMIN_PIN) {
      setIsUnlocked(true);
      return true;
    }
    return false;
  }, []);

  // Lock admin
  const lockAdmin = useCallback(() => {
    setIsUnlocked(false);
  }, []);

  // Toggle idle timeout
  const toggleIdleTimeout = useCallback(() => {
    setIdleTimeoutEnabled(prev => !prev);
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []); // No dependencies needed since we're using ref

  // Exit app (Android only)
  const exitApp = useCallback(() => {
    if (Platform.OS === 'android') {
      BackHandler.exitApp();
    }
  }, []);

  // Reset app
  const resetApp = useCallback(() => {
    // For now, just reset state - navigation reset will be handled by the screens
    // TODO: Implement proper navigation reset through context or events
    setIsUnlocked(false);
    setIsIdle(false);
  }, []);

  const value: KioskContextType = {
    isUnlocked,
    isIdle,
    idleTimeoutEnabled,
    unlockAdmin,
    lockAdmin,
    resetIdleTimer,
    toggleIdleTimeout,
    exitApp,
    resetApp,
  };

  return (
    <KioskContext.Provider value={value}>
      {children}
    </KioskContext.Provider>
  );
};

export const useKiosk = (): KioskContextType => {
  const context = useContext(KioskContext);
  if (context === undefined) {
    throw new Error('useKiosk must be used within a KioskProvider');
  }
  return context;
};
