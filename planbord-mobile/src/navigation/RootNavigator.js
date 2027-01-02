import { useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import EmployeeTabs from './EmployeeTabs';
import AdminTabs from './AdminTabs.js';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const [role, setRole] = useState(null); // TODO Phase 4: replaced by useAuth()

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {role === null ? (
        <Stack.Screen name="Login">
          {props => <LoginScreen {...props} onLogin={setRole} />}
        </Stack.Screen>
      ) : role === 'MEDEWERKER' ? (
        <Stack.Screen name="Employee">{props => <EmployeeTabs />}</Stack.Screen>
      ) : (
        <Stack.Screen name="AdminTabs" component={AdminTabs} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
