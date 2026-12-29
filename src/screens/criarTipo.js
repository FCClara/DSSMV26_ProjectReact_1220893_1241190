import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, ActivityIndicator } from 'react-native';
import AppContext from '../context/AppContext';
import { adicionarTipo } from '../context/actions/tiposActions'; // faz o POST à API

export default function AdicionarTipo() {
  const {dispatch} = useContext(AppContext);
  const [nome, setNome] = useState('');
  const [saving, setSaving] = useState(false);
  const [mensagem, setMensagem] = useState(null); // { texto, erro }

  const guardar = async () => {
    const valor = nome.trim();
    if (!valor) {
      setMensagem({ texto: 'Escreve o nome do tipo.', erro: true });
      return;
    }

    setSaving(true);
    setMensagem(null);
    try {
      await adicionarTipo(valor, dispatch);
      setNome(''); // limpa o campo para poder adicionar outro
      setMensagem({ texto: `Tipo "${valor}" criado.`, erro: false });
    } catch (e) {
      //quando ja existe, na mensagem tem um already exists, estou a usa-lo para identificar se é esse o erro
      const duplicado = /already exists/i.test(e.mensagem);
      //setMensagem({ texto: e.message, erro: true });
      setMensagem({
        texto: duplicado ? `o Tipo ${valor} já existe` : e.mensagem,
        erro: true,
      })
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Tipo</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome do tipo"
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
