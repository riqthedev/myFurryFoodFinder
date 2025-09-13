import React from 'react';
import { Navigation } from './src/navigation';
import { KioskProvider } from './src/kiosk/KioskProvider';
import { IdleTimer } from './src/kiosk/IdleTimer';
import { ErrorBoundary } from './src/app/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <KioskProvider>
        <IdleTimer>
          <Navigation />
        </IdleTimer>
      </KioskProvider>
    </ErrorBoundary>
  );
} 