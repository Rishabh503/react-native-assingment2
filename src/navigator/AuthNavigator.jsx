import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from '../screens/Login';
import OnBoarding from '../screens/OnBoarding';

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="OnBoarding"
        component={OnBoarding}
      />

      <Stack.Screen
        name="Login"
        component={Login}
      />
    </Stack.Navigator>
  );
}