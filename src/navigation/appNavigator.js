import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/homeScreen';
import CriarTipo from '../screens/criarTipo';
import CriarFornecedor from "../screens/criarFornecedor";
import ListaProdutos from "../screens/listaProdutos";
import DetalheProduto from "../screens/detalhesProduto";
import HistoricoProduto from "../screens/historicoProduto";
import CriarProduto from "../screens/criarProduto"
import MoverProduto from "../screens/moverProduto"
import ListaPrecos from "../screens/listaPreco"
import MudarPreco from "../screens/mudarPreco"

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen
          name="Welcome"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="CriarTipo" component={CriarTipo} options={{title: '' }} />
        <Stack.Screen name="CriarFornecedor" component={CriarFornecedor} options={{title: '' }} />
        <Stack.Screen name="ListaProdutos" component={ListaProdutos} options={{title: ' ' }} />
        <Stack.Screen name="DetalheProduto" component={DetalheProduto} options={{ title: '' }} />
        <Stack.Screen name="HistoricoProduto" component={HistoricoProduto} options={{ title: '' }} />
        <Stack.Screen name="CriarProduto" component={CriarProduto} options={{title:''}} />
        <Stack.Screen name="MoverProduto" component={MoverProduto} options={{title: ''}} />
        <Stack.Screen name="ListaPrecos" component={ListaPrecos} options={{title: ''}}/>
        <Stack.Screen name="MudarPreco" component={MudarPreco} options={{title: ''}}/> 
      </Stack.Navigator>
    </NavigationContainer>
  );
}