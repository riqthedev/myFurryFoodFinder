import React, { useEffect } from 'react';
import { Pressable, ViewStyle } from 'react-native';
import { useKiosk } from './KioskProvider';

interface IdleTimerProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const IdleTimer: React.FC<IdleTimerProps> = ({ children, style }) => {
  const { resetIdleTimer } = useKiosk();

  // Reset idle timer on any touch
  const handleTouch = () => {
    resetIdleTimer();
  };

  return (
    <Pressable
      style={[{ flex: 1 }, style]}
      onPress={handleTouch}
      onLongPress={handleTouch}
      onPressIn={handleTouch}
      onPressOut={handleTouch}
      onTouchStart={handleTouch}
      onTouchEnd={handleTouch}
      onTouchMove={handleTouch}
      onTouchCancel={handleTouch}
      accessible={false}
      accessibilityRole="none"
    >
      {children}
    </Pressable>
  );
};
