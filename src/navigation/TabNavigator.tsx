import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';

import { MaterialIcons } from '@expo/vector-icons';
import ProfileScreen from '../screens/ProfilScreen';
import HistoriqueScreen from '../screens/HistoriqueScreen';
import ServiceScreen from '../screens/ServiceScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#007bff',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Profile') {
            iconName = 'person';
          } else if (route.name === "Historique") {
            iconName = 'history';
          } else if ( route.name === "Services") {
            iconName= 'account-balance-wallet';
          }

          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name='Historique' component={HistoriqueScreen}/>
      <Tab.Screen name="Services" component={ServiceScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}