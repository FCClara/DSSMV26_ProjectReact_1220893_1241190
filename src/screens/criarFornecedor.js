import React, { useState, useContext } from 'react';
import AppContext from '../context/AppContext';
import {View, Text, StyleSheet, TextInput, Button, ActivityIndicator} from 'react-native';
import { adicionarFornecedor } from '../context/actions/fornecedorActions';

export default function CriarFornecedor() {
  const [nome, setNome] = useState('');
  const [saving, setSaving] = useState(false);
  const [mensagem, setMensagem] = useState(null); // { texto, erro }
  const { dispatch } = useContext(AppContext);

  const guardar = async () => {
    const valor = nome.trim();
    if (!valor) {
      setMensagem({ texto: 'Escreve o nome do fornecedor.', erro: true });
      return;
    }

    setSaving(true);
    setMensagem(null);
    try {
      await adicionarFornecedor(valor, dispatch);
      setNome('');
      setMensagem({ texto: `Fornecedor "${valor}" criado.`, erro: false });
    } catch (e) {
      setMensagem({ texto: e.message, erro: true });
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Fornecedor</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome do fornecedor"
        value={nome}
        onChangeText={setNome}
        editable={!saving}
        onSubmitEditing={guardar}
      />
      {saving ? (
        <ActivityIndicator />
      ) : (
        <Button title="Guardar" onPress={guardar} />
      )}
      {mensagem && (
        <Text style={[styles.mensagem, mensagem.erro && styles.erro]}>
          {mensagem.texto}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16 },
  title: { fontSize: 28, textAlign: 'center', marginBottom: 24 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
  },
  mensagem: { marginTop: 16, textAlign: 'center', color: 'green' },
  erro: { color: 'red' },
});
