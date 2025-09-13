import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { BreedSelectScreen } from '../screens/BreedSelectScreen';
import { LifeStageSelector } from '../screens/LifeStageSelector';
import { FoodTypeSelector } from '../screens/FoodTypeSelector';
import { FoodIntolerancesSelector } from '../screens/FoodIntolerancesSelector';
import { ResultsScreen } from '../screens/ResultsScreen';

export type RootStackParamList = {
  Welcome: undefined;
  BreedSelect: undefined;
  LifeStage: undefined;
  FoodType: undefined;
  FoodIntolerances: undefined;
  Results: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const Navigation: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
          gestureEnabled: false, // Disable gestures for kiosk mode
          animation: 'none', // No animations for kiosk mode
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="BreedSelect" component={BreedSelectScreen} />
        <Stack.Screen name="LifeStage" component={LifeStageSelector} />
        <Stack.Screen name="FoodType" component={FoodTypeSelector} />
        <Stack.Screen name="FoodIntolerances" component={FoodIntolerancesSelector} />
        <Stack.Screen name="Results" component={ResultsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
