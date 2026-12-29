import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function HomeScreen({navigation}) {
  return (
    <View style={styles.container}>
      {/* <Text style={styles.title}>Home</Text> */}
      <Button title="Criar Tipo" onPress={() => navigation.navigate('CriarTipo')} />
      <Button title="Criar Fornecedor" onPress={() => navigation.navigate('CriarFornecedor')} />
      <Button title="Lista de Produtos" onPress={() => navigation.navigate('ListaProdutos')} />
      <Button title="Criar Produtos" onPress={()=> navigation.navigate('CriarProduto')} />
      <Button title="Mover Produtos" onPress={()=> navigation.navigate('MoverProduto')} />
      <Button title="Lista de Precos" onPress={()=> navigation.navigate('ListaPrecos')}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28 },
});