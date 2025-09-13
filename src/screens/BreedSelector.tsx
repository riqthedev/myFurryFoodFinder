import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { Dropdown } from '../components/Dropdown';
import { useAppContext } from '../context/AppContext';
import breedsData from '../data/breeds.json';

export function BreedSelector() {
  const { state, dispatch } = useAppContext();
  const [selectedBreeds, setSelectedBreeds] = useState<string[]>([]);
  const [canContinue, setCanContinue] = useState(false);

  useEffect(() => {
    // Check if we can proceed based on breed type and selections
    if (state.breedType === 'pure' && selectedBreeds.length === 1) {
      setCanContinue(true);
    } else if (state.breedType === 'cross' && selectedBreeds.length === 2) {
      setCanContinue(true);
    } else {
      setCanContinue(false);
    }
  }, [state.breedType, selectedBreeds]);

  const handleBreedTypeSelect = (type: 'pure' | 'cross') => {
    dispatch({ type: 'SET_BREED_TYPE', payload: type });
    setSelectedBreeds([]);
  };

  const handleBreedSelect = (breed: string, index: number) => {
    const newBreeds = [...selectedBreeds];
    newBreeds[index] = breed;
    setSelectedBreeds(newBreeds);
  };

  const handleContinue = () => {
    dispatch({ type: 'SET_BREEDS', payload: selectedBreeds });
    dispatch({ type: 'SET_SCREEN', payload: 'life-stage-selector' });
  };

  const handleBack = () => {
    dispatch({ type: 'SET_SCREEN', payload: 'welcome' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-secondary-50 to-primary-50 py-10 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Arrow */}
        <div className="mb-8">
          <button
            onClick={handleBack}
            className="inline-flex items-center space-x-2 text-primary-400 hover:text-primary-600 transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-primary-300 focus:ring-offset-2 rounded-xl p-2"
            aria-label="Go back to welcome screen"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-xl font-semibold">Back</span>
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6 leading-tight">
            What type of dog do you have?
          </h1>
          <p className="text-xl md:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            Select whether your dog is a purebred or crossbreed
          </p>
        </div>

        {/* Step 1: Breed Type Selection */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-neutral-800 mb-8 text-center">
            Step 1: Choose Breed Type
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Purebred Option */}
            <div className="relative">
              <button
                onClick={() => handleBreedTypeSelect('pure')}
                className={`w-full p-8 rounded-3xl border-4 transition-all duration-300 transform hover:scale-105 shadow-xl ${
                  state.breedType === 'pure'
                    ? 'border-primary-400 bg-primary-50 ring-4 ring-primary-200'
                    : 'border-neutral-300 bg-white hover:border-primary-300 hover:shadow-2xl'
                } focus:outline-none focus:ring-4 focus:ring-primary-300 focus:ring-offset-2`}
                aria-label="Select purebred dog"
              >
                <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-primary-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-neutral-800 mb-3">Purebred</h3>
                <p className="text-neutral-600 text-lg leading-relaxed">Select one breed from our comprehensive list</p>
              </button>
            </div>

            {/* Crossbreed Option */}
            <div className="relative">
              <button
                onClick={() => handleBreedTypeSelect('cross')}
                className={`w-full p-8 rounded-3xl border-4 transition-all duration-300 transform hover:scale-105 shadow-xl ${
                  state.breedType === 'cross'
                    ? 'border-primary-400 bg-primary-50 ring-4 ring-primary-200'
                    : 'border-neutral-300 bg-white hover:border-primary-300 hover:shadow-2xl'
                } focus:outline-none focus:ring-4 focus:ring-primary-300 focus:ring-offset-2`}
                aria-label="Select crossbreed dog"
              >
                <div className="w-24 h-24 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-secondary-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-neutral-800 mb-3">Crossbreed</h3>
                <p className="text-neutral-600 text-lg leading-relaxed">Select two breeds to find the best match</p>
              </button>
            </div>
          </div>
        </div>

        {/* Step 2: Breed Selection */}
        {state.breedType && (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl mb-16 relative">
            <h2 className="text-2xl font-bold text-neutral-800 mb-8 text-center">
              Step 2: {state.breedType === 'pure' ? 'Select Your Dog\'s Breed' : 'Select Your Dog\'s Breeds'}
            </h2>
            
            <div className="max-w-2xl mx-auto">
              <div className={`grid gap-8 ${state.breedType === 'cross' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                {/* Primary/First Breed Dropdown */}
                <div className="relative">
                  <Dropdown
                    options={breedsData}
                    value={selectedBreeds[0] || ''}
                    onChange={(breed) => handleBreedSelect(breed, 0)}
                    placeholder="Select first breed..."
                    label={state.breedType === 'pure' ? 'Breed' : 'Primary Breed'}
                  />
                </div>
                
                {/* Secondary Breed Dropdown (Crossbreed only) */}
                {state.breedType === 'cross' && (
                  <div className="relative">
                    <Dropdown
                      options={breedsData.filter(breed => breed !== selectedBreeds[0])}
                      value={selectedBreeds[1] || ''}
                      onChange={(breed) => handleBreedSelect(breed, 1)}
                      placeholder="Select second breed..."
                      label="Secondary Breed"
                      disabled={!selectedBreeds[0]}
                    />
                  </div>
                )}
              </div>
            </div>
            
            {/* Buffer zone to prevent dropdown overlap */}
            <div className="h-16"></div>
          </div>
        )}

        {/* Continue Button */}
        {canContinue && (
          <div className="text-center mt-12">
            <Button 
              onClick={handleContinue} 
              size="large"
              aria-label="Continue to life stage selection"
            >
              Continue to Life Stage →
            </Button>
          </div>
        )}

        {/* Progress indicator */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/60 rounded-full px-6 py-3 shadow-lg">
            <div className="w-3 h-3 bg-primary-400 rounded-full"></div>
            <span className="text-neutral-700 font-medium">Step 1 of 3</span>
          </div>
        </div>
      </div>
    </div>
  );
} 