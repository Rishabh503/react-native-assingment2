import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomePage from '../../screens/HomePage';
import Details from '../../screens/resturant/Details';
import Cart from '../../screens/resturant/Cart';

const Stack = createNativeStackNavigator();

export default function DynamicStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        animation: 'slide_from_right',
        headerStyle: {
          backgroundColor: '#ff5a5f',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        headerBackTitle: 'Back',
        headerBackTitleVisible: true,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomePage}
        options={{
          title: 'Food Delivery',
        }}
      />

      <Stack.Screen
        name="RestaurantDetail"
        component={Details}
        options={{
          title: 'Restaurant Details',
        }}
      />

      <Stack.Screen
        name="Cart"
        component={Cart}
        options={{
          title: 'My Cart',
        }}
      />
    </Stack.Navigator>
  );
}