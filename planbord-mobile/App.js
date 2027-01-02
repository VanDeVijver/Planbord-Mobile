import './src/i18n';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SettingsProvider, useSettings } from './src/context/SettingsContext';
import { createNavigationTheme } from './src/navigation/navTheme';
import RootNavigator from './src/navigation/RootNavigator';

const AppContent = () => {
  const { loaded, theme, colors } = useSettings();

  if (!loaded) {
    return null;
  }

  return (
    <NavigationContainer theme={createNavigationTheme(theme, colors)}>
      <RootNavigator />
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
}
