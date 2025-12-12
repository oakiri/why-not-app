import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import MenuStackNavigator from './MenuStackNavigator'; 
import ProfileScreen from '../screens/client/ProfileScreen';
import CartScreen from '../screens/client/CartScreen'; // 1. Importa la pantalla del carrito

const Tab = createBottomTabNavigator();

export default function ClientNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#FFD600',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: { backgroundColor: '#000' },
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="MenuTab"
        component={MenuStackNavigator} 
        options={{
          title: 'Menú',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="silverware-fork-knife" color={color} size={size} />
          ),
        }} 
      />

      {/* 2. Añade la nueva pestaña del Carrito aquí */}
      <Tab.Screen 
        name="CartTab"
        component={CartScreen} 
        options={{
          title: 'Mi Pedido',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="cart-outline" color={color} size={size} />
          ),
        }} 
      />

      <Tab.Screen 
        name="ProfileTab"
        component={ProfileScreen} 
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account-circle-outline" color={color} size={size} />
          ),
        }} 
      />
    </Tab.Navigator>
  );
}