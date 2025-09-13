import React, { Component, ErrorInfo, ReactNode } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { tokens } from '../theme/tokens';
import { typography } from '../theme/typography';

const { width, height } = Dimensions.get('window');

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }
    
    // In production, you might want to send this to a logging service
    // but never show stack traces to users in kiosk mode
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <View style={styles.errorContainer}>
            <Text style={[typography.adminTitle, styles.title]}>
              Something went wrong
            </Text>
            <Text style={[typography.adminText, styles.message]}>
              The application encountered an unexpected error. Please try again.
            </Text>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={this.handleReset}
              hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
            >
              <Text style={[typography.adminButton, styles.resetText]}>
                Try Again
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: tokens.spacing.xl,
  },
  errorContainer: {
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.xl,
    alignItems: 'center',
    maxWidth: Math.min(width * 0.8, 400),
    ...tokens.shadow.medium,
  },
  title: {
    marginBottom: tokens.spacing.lg,
    color: tokens.colors.error,
  },
  message: {
    marginBottom: tokens.spacing.xl,
    textAlign: 'center',
    lineHeight: tokens.lineHeight.admin,
  },
  resetButton: {
    backgroundColor: tokens.colors.accent,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.xl,
    borderRadius: tokens.radii.md,
    minHeight: tokens.kiosk.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetText: {
    color: tokens.colors.surface,
  },
});
