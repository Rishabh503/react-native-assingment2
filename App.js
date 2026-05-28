import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/authContext';
import { CartProvider } from './src/context/CartContext';
import RootNavigator from './src/navigator/rootNavigator';

// Deep linking configuration
const linking = {
  prefixes: ['foodapp://'],
  config: {
    screens: {
      MainApp: {
        screens: {
          HomeTab: {
            screens: {
              RestaurantDetail: 'restaurant/:id',
            },
          },
        },
      },
    },
  },
};

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <NavigationContainer linking={linking}>
          <RootNavigator />
        </NavigationContainer>
      </CartProvider>
    </AuthProvider>
  );
}