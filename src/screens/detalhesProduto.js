import React from 'react';
import { View, Text, StyleSheet,Button } from 'react-native';

export default function DetalheProduto({ route, navigation }) {
  const { produto } = route.params; // ta a ler o produto que foi enviado da tela de listaProdutos, como parametro

  const tipo = Array.isArray(produto.tipo) ? produto.tipo[0] : produto.tipo;
  const fornecedor = Array.isArray(produto.fornecedor) ? produto.fornecedor[0] : produto.fornecedor;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{produto.nome}</Text>
      <Text style={styles.label}>
        Tipo: {tipo ? tipo.tipo : 'Sem tipo'}
      </Text>
      <Text>Preço: {produto.preco}</Text>
      <Text>Quantidade Armazém: {produto.quantidadeArmazem}</Text>
      <Text>Quantidade Montra: {produto.quantidadeMontra}</Text>
      <Text style={styles.label}>
        Fornecedor: {fornecedor ? fornecedor.nome : 'Sem fornecedor'}
      </Text>
      <Button title="Historico" onPress={() => navigation.navigate('HistoricoProduto', { produto })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
});