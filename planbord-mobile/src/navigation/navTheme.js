import { DarkTheme, DefaultTheme } from '@react-navigation/native';

export const createNavigationTheme = (theme, colors) => {
  const base = theme === 'dark' ? DarkTheme : DefaultTheme;

  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.text,
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      notification: colors.error,
    },
  };
};

export const stackOptions = colors => ({
  headerStyle: { backgroundColor: colors.card },
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: 'bold' },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: colors.background },
});

export const tabOptions = colors => ({
  headerShown: false,
  tabBarActiveTintColor: colors.text,
  tabBarInactiveTintColor: colors.muted,
  tabBarStyle: {
    backgroundColor: colors.card,
    borderTopColor: colors.border,
  },
  tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
});
