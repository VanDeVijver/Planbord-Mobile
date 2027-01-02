import { View, Text, TextInput, Button } from 'react-native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const LoginScreen = ({ onLogin }) => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  // TODO Phase 4: call the API
  const handleLogin = () => {
    if (email.trim() === '') {
      setError(t('login.errors.emailRequired'));
      return;
    }
    if (!email.includes('@')) {
      setError(t('login.errors.emailInvalid'));
      return;
    }
    if (password === '') {
      setError(t('login.errors.passwordRequired'));
      return;
    }
    setError(null);
    onLogin(email.startsWith('planner') ? 'PLANNER' : 'MEDEWERKER');
  };

  return (
    <View>
      <Text>{t('login.title')}</Text>
      <Text>{t('login.subtitle')}</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder={t('login.email')}
        accessibilityLabel={t('login.email')}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder={t('login.password')}
        accessibilityLabel={t('login.password')}
        secureTextEntry
        autoComplete="password"
      />
      {error ? <Text>{error}</Text> : null}
      <Button title={t('login.submit')} onPress={handleLogin} />
    </View>
  );
};

export default LoginScreen;
