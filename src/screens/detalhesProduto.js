import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetalheProduto({ route }) {
  const { produto } = route.params; // ta a ler o produto que foi enviado da tela de listaProdutos, como parametro

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{produto.nome}</Text>
      {/* adicionar os outros campos do produto aqui que queremos */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
});