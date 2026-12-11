import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity,
} from 'react-native';
import historicoProdutosStore from '../store/historicoProdutosStore'; //guarda o estado da lista de produtos
import { carregarHistorico } from '../actions/historicoActions'; //vai buscar ao api

// a relação pode vir como string, objeto ou array de objetos
const getId = (valor) => {
  const raw = Array.isArray(valor) ? valor[0] : valor;
  return typeof raw === 'string' ? raw : raw?._id;
};

export default function HistoricoProduto({ route }) {
    const { produto } = route.params;

    const [state, setState] = useState(historicoProdutosStore.getState()); 

  useEffect(() => {
    //dispara a action. Ela envia HISTORICO_LOADING, faz o pedido à API e envia HISTORICO_LOADED
    const unsubscribe = historicoProdutosStore.subscribe(() => 
      setState(historicoProdutosStore.getState())
    );
    carregarHistorico(); // fires the action
    return unsubscribe; // pra nao ouvir mais o store
  }, []);

  //so separa o objeto em três variáveis para facilitar o uso
  const { historico, loading, error } = state;

  //se estiver a carregar mostra uma rodinha 
  if (loading) return <ActivityIndicator style={styles.center} size="large" />;
  //mostra o erro se houver
  if (error) return <Text style={styles.center}>Erro: {error}</Text>;
    
  const doProduto = historico.filter((item) => getId(item.produto) === produto._id);

  //nao ta a funcionar :)
  return (
        <View style={styles.container}>
        <Text style={styles.title}>Historico Produto: {produto.nome}</Text>

        <View style={[styles.row, styles.header]}>
          <Text style={styles.cell}>Descrição</Text>
          <Text style={styles.cell}>Quantidade</Text>
        </View>

        <FlatList
            //columnWrapperStyle={{justifyContent: 'space-between'}}
            data={doProduto}
            keyExtractor={(item) => item._id}
            ListEmptyComponent={() => <Text style={styles.ListEmptyComponent}>Sem histórico</Text>}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <Text style={styles.cell}>{item.descricao}</Text> 
                <Text style={styles.cell}>{item.quantidade}</Text>
              </View>
            )}
        />
        </View>
    );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, textAlign: 'center', marginTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  header: { borderBottomWidth: 2, borderColor: '#999' },
  cell: { flex: 3 },
  cellQtd: { flex: 1, textAlign: 'right' },
  bold: { fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 24 },
});