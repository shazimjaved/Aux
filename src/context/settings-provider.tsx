
'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface Settings {
  enablePageTransitions: boolean;
  enableVideoBackgrounds: boolean;
  enablePromotionalPopups: boolean;
  showRadioPlayer: boolean;
  enableGlobalVisualizer: boolean;
}

interface SettingsContextType {
  settings: Settings;
  setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  isReady: boolean; // To know when settings have been loaded from localStorage
}

const defaultSettings: Settings = {
  enablePageTransitions: true,
  enableVideoBackgrounds: true,
  enablePromotionalPopups: true,
  showRadioPlayer: true,
  enableGlobalVisualizer: true,
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // This effect runs only on the client, after initial render
    try {
      const storedSettings = localStorage.getItem('audex-settings');
      if (storedSettings) {
        setSettings(prev => ({...defaultSettings, ...JSON.parse(storedSettings)}));
      }
    } catch (error) {
      console.error("Failed to load settings from localStorage:", error);
    }
    // Mark as ready once settings have been loaded (or attempted to load)
    setIsReady(true);
  }, []);

  const setSetting = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings(prevSettings => {
      const newSettings = { ...prevSettings, [key]: value };
      try {
        localStorage.setItem('audex-settings', JSON.stringify(newSettings));
      } catch (error) {
         console.error("Failed to save settings to localStorage:", error);
      }
      return newSettings;
    });
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, setSetting, isReady }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
