import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import TabNavigator from './TabNavigator';
import Envoi from '../components/Transactions/cashmoov/Envoi';
import NotificationScreen from '../screens/NotificationScreen';
import SecuriteScreen from '../screens/profil/SecuriteScreen';
import PreferenceNScreen from '../screens/profil/PreferenceNScreen';
import LimiteScreen from '../screens/profil/LimiteScreen';
import Reception from '../components/Transactions/cashmoov/Reception';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Main" 
        component={TabNavigator} 
        options={{ headerShown: false }}
      />
      {/** Tous les autres écrans ici */}
      <Stack.Screen name='Envoi' component={Envoi} options={{ headerShown: false}}/>
      <Stack.Screen name='Notification' component={NotificationScreen} options={{ headerShown: false}} />
      <Stack.Screen name='SecuriteScreen' component={SecuriteScreen} options={{ headerShown: false}}/>
      <Stack.Screen name='PreferenceNotif' component={PreferenceNScreen} options={{ headerShown: false}} />
      <Stack.Screen name='Limite' component={LimiteScreen} options={{ headerShown: false}}/>
      <Stack.Screen name='Reception' component={Reception}/>
    </Stack.Navigator>
  );
}