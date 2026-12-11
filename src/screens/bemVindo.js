import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function BemVindo({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem vindo</Text>
        {/* este Home vai para appnavigator e identifica o botao */}
      <Button title="Entrar" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 24 },
});