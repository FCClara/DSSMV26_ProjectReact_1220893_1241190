import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BemVindo from '../screens/bemVindo';
import HomeScreen from '../screens/homeScreen';
import CriarTipo from '../screens/criarTipo';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen
          name="Welcome"
          component={BemVindo}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CriarTipo" component={CriarTipo} options={{title: 'Criar Tipo' }} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}