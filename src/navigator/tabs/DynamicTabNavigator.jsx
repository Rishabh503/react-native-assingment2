import Orders from "../../screens/Orders";
import Profile from "../../screens/Profile";
import Search from "../../screens/Search";
import HomePage from "../../screens/HomePage";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

export default function DynamicTabNavigator({route}) {
     const user = route.params?.user;
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomePage} initialParams={{user}} />
      <Tab.Screen name="Search" component={Search} />
      <Tab.Screen name="Order" component={Orders} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}