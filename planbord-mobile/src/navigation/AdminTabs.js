import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../context/SettingsContext';
import { stackOptions, tabOptions } from './navTheme';
import ReportsScreen from '../screens/ReportsScreen';
import ReportCheckScreen from '../screens/ReportCheckScreen';
import SiteScreen from '../screens/SiteScreen';
import SettingsScreen from '../screens/SettingsScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';

const Tab = createBottomTabNavigator();
const ReportsStack = createNativeStackNavigator();
const PlanningStack = createNativeStackNavigator();
const ProjectsStack = createNativeStackNavigator();
const MoreStack = createNativeStackNavigator();

const ICONS = {
  ReportsTab: 'document-text-outline',
  PlanningTab: 'calendar-outline',
  ProjectsTab: 'business-outline',
  MoreTab: 'ellipsis-horizontal-circle-outline',
};

const ReportsStackScreen = () => {
  const { t } = useTranslation();
  const { colors } = useSettings();

  return (
    <ReportsStack.Navigator screenOptions={stackOptions(colors)}>
      <ReportsStack.Screen
        name="Reports"
        component={ReportsScreen}
        options={{ title: t('reports.title') }}
      />
      <ReportsStack.Screen
        name="ReportCheck"
        component={ReportCheckScreen}
        options={{ title: t('check.title') }}
      />
      <ReportsStack.Screen
        name="Site"
        component={SiteScreen}
        options={{ title: t('site.title') }}
      />
    </ReportsStack.Navigator>
  );
};

const PlanningStackScreen = () => {
  const { t } = useTranslation();
  const { colors } = useSettings();

  return (
    <PlanningStack.Navigator screenOptions={stackOptions(colors)}>
      <PlanningStack.Screen
        name="Planning"
        component={PlaceholderScreen}
        options={{ title: t('tabs.planning') }}
      />
    </PlanningStack.Navigator>
  );
};

const ProjectsStackScreen = () => {
  const { t } = useTranslation();
  const { colors } = useSettings();

  return (
    <ProjectsStack.Navigator screenOptions={stackOptions(colors)}>
      <ProjectsStack.Screen
        name="Projects"
        component={PlaceholderScreen}
        options={{ title: t('tabs.projects') }}
      />
    </ProjectsStack.Navigator>
  );
};

const MoreStackScreen = () => {
  const { t } = useTranslation();
  const { colors } = useSettings();

  return (
    <MoreStack.Navigator screenOptions={stackOptions(colors)}>
      <MoreStack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: t('settings.title') }}
      />
    </MoreStack.Navigator>
  );
};

const AdminTabs = () => {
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
        name="ReportsTab"
        component={ReportsStackScreen}
        options={{ title: t('tabs.reports') }}
      />
      <Tab.Screen
        name="PlanningTab"
        component={PlanningStackScreen}
        options={{ title: t('tabs.planning') }}
      />
      <Tab.Screen
        name="ProjectsTab"
        component={ProjectsStackScreen}
        options={{ title: t('tabs.projects') }}
      />
      <Tab.Screen
        name="MoreTab"
        component={MoreStackScreen}
        options={{ title: t('tabs.more') }}
      />
    </Tab.Navigator>
  );
};

export default AdminTabs;
