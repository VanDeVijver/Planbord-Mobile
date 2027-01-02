import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../i18n';
import { palettes } from '../themes/colors';

const STORAGE_KEY = 'planbord.settings';
const DEFAULTS = { theme: 'light', language: i18n.language, tolerance: 15 };

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULTS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved !== null) {
          const merged = { ...DEFAULTS, ...JSON.parse(saved) };
          setSettings(merged);
          await i18n.changeLanguage(merged.language);
        }
      } catch (error) {
        console.warn('Could not load the settings', error);
      } finally {
        setLoaded(true);
      }
    };
    loadSettings();
  }, []);

  const updateSetting = async (field, value) => {
    const updated = { ...settings, [field]: value };
    setSettings(updated);

    try {
      if (field === 'language') {
        await i18n.changeLanguage(value);
      }
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.warn('Could not save the settings', error);
    }
  };

  const contextValue = {
    ...settings,
    loaded,
    colors: palettes[settings.theme],
    setTheme: theme => updateSetting('theme', theme),
    setLanguage: language => updateSetting('language', language),
    setTolerance: tolerance => updateSetting('tolerance', tolerance),
  };

  return (
    <SettingsContext.Provider value={contextValue}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);

  if (context === null) {
    throw new Error('useSettings must be used inside a SettingsProvider');
  }

  return context;
};
