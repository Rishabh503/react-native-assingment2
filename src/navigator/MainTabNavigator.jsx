import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useContext } from 'react';

import DynamicStackNavigator from './stack/DynamicStackNavigator';
import Search from '../screens/Search';
import Orders from '../screens/Orders';
import DynamicDrawerNavigator from './drawer/DynamicDrawerNavigator';
import { CartContext } from '../context/CartContext';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  const { cart } = useContext(CartContext);
  
  // Calculate total items in cart
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#ff5a5f',
        tabBarInactiveTintColor: '#666',
        headerStyle: {
          backgroundColor: '#ff5a5f',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={DynamicStackNavigator}
        options={({ route }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? '';
          const shouldHide = routeName === 'RestaurantDetail' || routeName === 'Cart';
          return {
            title: 'Home',
            headerShown: false,
            tabBarStyle: shouldHide ? { display: 'none' } : undefined,
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name="home-outline"
                size={size}
                color={color}
              />
            ),
          };
        }}
      />

      <Tab.Screen
        name="Search"
        component={Search}
        options={{
          title: 'Search',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="search-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Orders"
        component={Orders}
        options={{
          title: 'Orders',
          tabBarBadge: cartItemCount > 0 ? cartItemCount : undefined,
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="receipt-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={DynamicDrawerNavigator}
        options={{
          title: 'Profile',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}