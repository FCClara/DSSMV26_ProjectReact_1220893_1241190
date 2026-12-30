import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, Button, ActivityIndicator, StyleSheet, } from 'react-native';
import AppContext from '../context/AppContext';
import { carregarProdutos, moverProduto, } from '../context/actions/produtosActions';
import MovimentoStock from '../components/movimentoStock';

const movimentos = [
  { id: 'ENTRADA', titulo: 'Fornecedor -> Armazém' },
  { id: 'REPOR', titulo: 'Armazém -> Montra' },
  { id: 'LIXO', titulo: 'Montra -> Lixo' },
];

export default function MoverProduto() {
  const { state, dispatch } = useContext(AppContext);
  const { data: produtos, loading, error } = state.produtos;
  const [idSelecionado, setIdSelecionado] = useState(null);
  const [saving, setSaving] = useState(false);
  const [mensagem, setMensagem] = useState(null); // { texto, erro }

  useEffect(() => {
    carregarProdutos(dispatch);
  }, [dispatch]);

  // vem do estado global, por isso as quantidades atualizam sozinhas
  const produto = produtos.find(p => p._id === idSelecionado);

  const escolher = id => {
    setIdSelecionado(id);
    setMensagem(null);
  };

  const mover = async (movimento, quantidade) => {
    setSaving(true);
    setMensagem(null);
    try {
      const registado = await moverProduto(idSelecionado, movimento, quantidade, dispatch);
      setMensagem(
        registado
          ? { texto: 'Stock atualizado.', erro: false }
          : { texto: 'Stock atualizado, mas o histórico não foi registado.', erro: true, },
      );
      return true;
    } catch (e) {
      setMensagem({ texto: e.message, erro: true });
      return false;
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <ActivityIndicator style={styles.centro} size="large" />;
  if (error) return <Text style={styles.centro}>Erro: {error}</Text>;

  if (!produto) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Escolhe um produto</Text>
        {produtos.map(p => (
          <TouchableOpacity
            key={p._id}
            style={styles.item}
            onPress={() => escolher(p._id)}
          >
            <Text>{p.nome}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titulo}>{produto.nome}</Text>
      <Text>Armazém: {produto.quantidadeArmazem ?? 0}</Text>
      <Text>Montra: {produto.quantidadeMontra ?? 0}</Text>
      <Button
        title="Trocar de produto"
        onPress={() => escolher(null)}
        disabled={saving}
      />

      {mensagem && (
        <Text style={mensagem.erro ? styles.erro : styles.sucesso}>
          {mensagem.texto}
        </Text>
      )}

      {movimentos.map(m => (
        <MovimentoStock
          key={m.id}
          titulo={m.titulo}
          disabled={saving}
          onMover={quantidade => mover(m.id, quantidade)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8 },
  centro: { flex: 1, textAlign: 'center', marginTop: 40 },
  titulo: { fontSize: 24, fontWeight: 'bold' },
  item: { padding: 12, borderBottomWidth: 1, borderColor: '#ddd' },
  sucesso: { color: 'green' },
  erro: { color: 'red' },
});
