import { useEffect } from 'react';
import { Platform, StatusBar } from 'react-native';

export const useImmersiveMode = () => {
  useEffect(() => {
    // Hide status bar on both platforms
    StatusBar.setHidden(true);

    // Additional Android-specific immersive mode
    if (Platform.OS === 'android') {
      // Set status bar to transparent and hidden
      StatusBar.setTranslucent(true);
      StatusBar.setHidden(true);
      
      // Note: For full immersive mode (hiding navigation bar),
      // you would need to use react-native-navigation-bar or similar
      // This is a basic implementation that works with Expo
    }

    return () => {
      // Restore status bar when component unmounts
      StatusBar.setHidden(false);
      if (Platform.OS === 'android') {
        StatusBar.setTranslucent(false);
        StatusBar.setHidden(false);
      }
    };
  }, []);
};
