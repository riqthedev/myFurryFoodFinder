import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Alert,
  Platform,
  Dimensions,
} from 'react-native';
import { useKiosk } from './KioskProvider';
import { tokens } from '../theme/tokens';
import { typography } from '../theme/typography';

const { width, height } = Dimensions.get('window');

interface AdminPanelProps {
  visible: boolean;
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ visible, onClose }) => {
  const [pin, setPin] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const { unlockAdmin, lockAdmin, toggleIdleTimeout, exitApp, resetApp } = useKiosk();

  const handlePinSubmit = () => {
    if (pin.length === 4) {
      const success = unlockAdmin(pin);
      if (success) {
        setIsUnlocked(true);
        setPin('');
      } else {
        Alert.alert('Invalid PIN', 'Please try again.');
        setPin('');
      }
    }
  };

  const handleLock = () => {
    lockAdmin();
    setIsUnlocked(false);
    onClose();
  };

  const handleExitApp = () => {
    Alert.alert(
      'Exit App',
      'Are you sure you want to exit the application?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Exit', style: 'destructive', onPress: exitApp },
      ]
    );
  };

  const handleResetApp = () => {
    Alert.alert(
      'Reset App',
      'Are you sure you want to reset the application? This will clear all data.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: resetApp },
      ]
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {!isUnlocked ? (
            // PIN Entry
            <View style={styles.pinContainer}>
              <Text style={[typography.adminTitle, styles.title]}>
                Admin Access
              </Text>
              <Text style={[typography.adminText, styles.subtitle]}>
                Enter 4-digit PIN
              </Text>
              <TextInput
                style={styles.pinInput}
                value={pin}
                onChangeText={setPin}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
                placeholder="0000"
                placeholderTextColor={tokens.colors.textSecondary}
                autoFocus
                onSubmitEditing={handlePinSubmit}
              />
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.button, styles.cancelButton]}
                  onPress={onClose}
                  hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                >
                  <Text style={[typography.adminButton, styles.cancelText]}>
                    Cancel
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.submitButton]}
                  onPress={handlePinSubmit}
                  hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                >
                  <Text style={[typography.adminButton, styles.submitText]}>
                    Submit
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            // Admin Actions
            <View style={styles.actionsContainer}>
              <Text style={[typography.adminTitle, styles.title]}>
                Admin Panel
              </Text>
              
              <TouchableOpacity
                style={styles.actionButton}
                onPress={toggleIdleTimeout}
                hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
              >
                <Text style={[typography.adminButton, styles.actionText]}>
                  Toggle Idle Timeout
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleResetApp}
                hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
              >
                <Text style={[typography.adminButton, styles.actionText]}>
                  Reset App
                </Text>
              </TouchableOpacity>

              {Platform.OS === 'android' && (
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={handleExitApp}
                  hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                >
                  <Text style={[typography.adminButton, styles.actionText]}>
                    Exit App
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[styles.button, styles.lockButton]}
                onPress={handleLock}
                hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
              >
                <Text style={[typography.adminButton, styles.lockText]}>
                  Lock Admin
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: tokens.colors.kioskOverlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: tokens.colors.kioskModal,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.xl,
    width: Math.min(width * 0.8, 400),
    maxHeight: height * 0.8,
    ...tokens.shadow.strong,
  },
  pinContainer: {
    alignItems: 'center',
  },
  actionsContainer: {
    alignItems: 'center',
  },
  title: {
    marginBottom: tokens.spacing.lg,
  },
  subtitle: {
    marginBottom: tokens.spacing.xl,
    color: tokens.colors.textSecondary,
  },
  pinInput: {
    borderWidth: 2,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radii.md,
    padding: tokens.spacing.md,
    fontSize: tokens.size.admin,
    textAlign: 'center',
    width: 120,
    marginBottom: tokens.spacing.xl,
    backgroundColor: tokens.colors.surface,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
  },
  button: {
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radii.md,
    minHeight: tokens.kiosk.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: tokens.colors.border,
  },
  submitButton: {
    backgroundColor: tokens.colors.accent,
  },
  lockButton: {
    backgroundColor: tokens.colors.warning,
    marginTop: tokens.spacing.lg,
  },
  cancelText: {
    color: tokens.colors.textPrimary,
  },
  submitText: {
    color: tokens.colors.surface,
  },
  lockText: {
    color: tokens.colors.surface,
  },
  actionButton: {
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radii.md,
    backgroundColor: tokens.colors.accentMuted,
    marginBottom: tokens.spacing.md,
    minHeight: tokens.kiosk.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  actionText: {
    color: tokens.colors.accent,
  },
});
