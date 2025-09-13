import React, { createContext, useContext, useReducer, type ReactNode } from 'react';

// Types
export type BreedType = 'pure' | 'cross' | null;
export type LifeStage = 'Birth to 12 Months' | '12 Months to 7 Years' | '7 Years and Up' | null;

interface AppState {
  breedType: BreedType;
  breeds: string[];
  lifeStage: LifeStage;
  currentScreen: 'welcome' | 'breed-selector' | 'life-stage-selector' | 'results';
}

type AppAction =
  | { type: 'SET_BREED_TYPE'; payload: BreedType }
  | { type: 'SET_BREEDS'; payload: string[] }
  | { type: 'SET_LIFE_STAGE'; payload: LifeStage }
  | { type: 'SET_SCREEN'; payload: AppState['currentScreen'] }
  | { type: 'RESET' };

// Initial state
const initialState: AppState = {
  breedType: null,
  breeds: [],
  lifeStage: null,
  currentScreen: 'welcome',
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_BREED_TYPE':
      return {
        ...state,
        breedType: action.payload,
        breeds: [], // Reset breeds when breed type changes
      };
    case 'SET_BREEDS':
      return {
        ...state,
        breeds: action.payload,
      };
    case 'SET_LIFE_STAGE':
      return {
        ...state,
        lifeStage: action.payload,
      };
    case 'SET_SCREEN':
      return {
        ...state,
        currentScreen: action.payload,
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

// Context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to use the context
export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
} 