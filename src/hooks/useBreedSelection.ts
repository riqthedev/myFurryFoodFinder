import { useState, useCallback, useMemo } from 'react';

export type BreedMode = 'purebred' | 'crossbreed';

interface UseBreedSelectionReturn {
  mode: BreedMode;
  selectedBreeds: string[];
  setMode: (mode: BreedMode) => void;
  toggleBreed: (breed: string) => void;
  isValidSelection: boolean;
  canSelectMore: boolean;
  maxSelections: number;
  clearSelection: () => void;
}

export const useBreedSelection = (): UseBreedSelectionReturn => {
  const [mode, setMode] = useState<BreedMode>('purebred');
  const [selectedBreeds, setSelectedBreeds] = useState<string[]>([]);

  const maxSelections = useMemo(() => {
    return mode === 'purebred' ? 1 : 2;
  }, [mode]);

  const canSelectMore = useMemo(() => {
    return selectedBreeds.length < maxSelections;
  }, [selectedBreeds.length, maxSelections]);

  const isValidSelection = useMemo(() => {
    if (mode === 'purebred') {
      return selectedBreeds.length === 1;
    }
    return selectedBreeds.length === 2;
  }, [mode, selectedBreeds.length]);

  const setModeAndClear = useCallback((newMode: BreedMode) => {
    setMode(newMode);
    setSelectedBreeds([]);
  }, []);

  const toggleBreed = useCallback((breed: string) => {
    setSelectedBreeds((prev) => {
      const isSelected = prev.includes(breed);
      
      if (isSelected) {
        // Remove breed if already selected
        return prev.filter((b) => b !== breed);
      } else {
        // Add breed if we can select more
        if (canSelectMore) {
          if (mode === 'purebred') {
            // For purebred, replace the current selection
            return [breed];
          } else {
            // For crossbreed, add to the list
            return [...prev, breed];
          }
        }
        // Can't select more, return current selection
        return prev;
      }
    });
  }, [canSelectMore, mode]);

  const clearSelection = useCallback(() => {
    setSelectedBreeds([]);
  }, []);

  return {
    mode,
    selectedBreeds,
    setMode: setModeAndClear,
    toggleBreed,
    isValidSelection,
    canSelectMore,
    maxSelections,
    clearSelection,
  };
};
