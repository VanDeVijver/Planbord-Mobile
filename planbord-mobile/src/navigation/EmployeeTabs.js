import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../context/SettingsContext';
import { stackOptions, tabOptions } from './navTheme';
import MyDayScreen from '../screens/MyDayScreen';
import DayReportScreen from '../screens/DayReportScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const MyDayStack = createNativeStackNavigator();
const SettingsStack = createNativeStackNavigator();

const ICONS = {
  MyDayTab: 'today-outline',
  SettingsTab: 'settings-outline',
};

const MyDayStackScreen = () => {
  const { t } = useTranslation();
  const { colors } = useSettings();

  return (
    <MyDayStack.Navigator screenOptions={stackOptions(colors)}>
      <MyDayStack.Screen
        name="MyDay"
        component={MyDayScreen}
        options={{ title: t('myDay.title') }}
      />
      <MyDayStack.Screen
        name="DayReport"
        component={DayReportScreen}
        options={{ title: t('report.title') }}
      />
    </MyDayStack.Navigator>
  );
};

const SettingsStackScreen = () => {
  const { t } = useTranslation();
  const { colors } = useSettings();

  return (
    <SettingsStack.Navigator screenOptions={stackOptions(colors)}>
      <SettingsStack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: t('settings.title') }}
      />
    </SettingsStack.Navigator>
  );
};

const EmployeeTabs = () => {
  const { t } = useTranslation();
  const { colors } = useSettings();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...tabOptions(colors),
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={ICONS[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen
        name="MyDayTab"
        component={MyDayStackScreen}
        options={{ title: t('tabs.myDay') }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsStackScreen}
        options={{ title: t('tabs.settings') }}
      />
    </Tab.Navigator>
  );
};

export default EmployeeTabs;
