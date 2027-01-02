import { View, Text, Switch, Button } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../context/SettingsContext';

const LANGUAGES = [
  { code: 'nl', label: 'Nederlands' },
  { code: 'en', label: 'English' },
];
const TOLERANCES = [5, 15, 30];

const SettingsScreen = () => {
  const { t } = useTranslation();
  const { theme, language, tolerance, setTheme, setLanguage, setTolerance } =
    useSettings();

  return (
    <View>
      <Text>{t('settings.dark')}</Text>
      <Switch
        value={theme === 'dark'}
        onValueChange={isDark => setTheme(isDark ? 'dark' : 'light')}
        accessibilityLabel={t('settings.dark')}
      />

      <Text>{t('settings.language')}</Text>
      {LANGUAGES.map(({ code, label }) => (
        <Button
          key={code}
          title={label}
          disabled={language === code}
          onPress={() => setLanguage(code)}
        />
      ))}

      <Text>{t('settings.tolerance')}</Text>
      {TOLERANCES.map(minutes => (
        <Button
          key={minutes}
          title={t('common.minutes', { count: minutes })}
          disabled={tolerance === minutes}
          onPress={() => setTolerance(minutes)}
        />
      ))}

      {/* TODO Phase 4: only for admins, a Button t('settings.admin') */}

      <Button
        title={t('settings.logout')}
        onPress={() => {
          /* TODO Phase 4: clear the token and the role */
        }}
      />
    </View>
  );
};

export default SettingsScreen;
