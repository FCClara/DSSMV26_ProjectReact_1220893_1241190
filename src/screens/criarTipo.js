import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CriarTipo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar Tipo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28 },
});
