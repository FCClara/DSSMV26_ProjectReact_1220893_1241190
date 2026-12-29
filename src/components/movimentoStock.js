import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function MovimentoStock({ titulo, disabled, onMover }) {
  const [quantidade, setQuantidade] = useState('');

  const confirmar = async () => {
    const correu = await onMover(Number(quantidade));
    if (correu) setQuantidade('');
  };

  return (
    <View style={styles.bloco}>
      <Text style={styles.titulo}>{titulo}</Text>
      <TextInput
        style={styles.input}
        placeholder="Quantidade"
        keyboardType="number-pad"
        value={quantidade}
        onChangeText={setQuantidade}
        editable={!disabled}
      />
      <Button title="Mover" onPress={confirmar} disabled={disabled} />
    </View>
  );
}

const styles = StyleSheet.create({
  bloco: { gap: 8, marginTop: 16 },
  titulo: { fontSize: 18, fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10 },
});
