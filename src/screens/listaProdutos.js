import React, { useContext, useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity
} from 'react-native';
import AppContext from '../context/AppContext';
import { carregarProdutos } from '../context/actions/produtosActions'; //vai buscar ao api
import { carregarTipos } from '../context/actions/tiposActions';


const getId = (tipos) => {
  const raw = Array.isArray(tipos) ? tipos[0] : tipos;
  return typeof raw === 'string' ? raw : raw?._id;
};

export default function ListaProdutos({ navigation }) {
  // initializa como null, depois vai buscar o estado do store

  const { state, dispatch } = useContext(AppContext);
  const { data: produtos, loading, error } = state.produtos;
  const { data: tipos, loading: loadingTipos, error: errorTipos } = state.tipos;

  // estado local: só interessa a este ecrã
  const [tipoSelecionado, setTipoSelecionado] = useState(''); // '' = todos os tipos
  const [aberto, setAberto] = useState(false); // dropdown aberto ou fechado

  useEffect(() => {
    carregarProdutos(dispatch);
    carregarTipos(dispatch);
  }, [dispatch]);


  //se estiver a carregar mostra uma rodinha 
  if (loading || loadingTipos) return <ActivityIndicator style={styles.center} size="large" />;

  if (error || errorTipos) {
    return <Text style={styles.center}>Erro: {error || errorTipos}</Text>;
  }

  const tipoNome = tipos.find((t) => t._id === tipoSelecionado)?.tipo ?? 'Todos os tipos';

  const produtosFiltrados = tipoSelecionado
    ? produtos.filter((p) => getId(p.tipo) === tipoSelecionado)
    : produtos;
    

  const escolher = (id) => {
    setTipoSelecionado(id);
    setAberto(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Produtos</Text>

      <View style={styles.dropdownWrapper}>

      {/* botao do dropdown: mostra o tipo atual e abre/fecha a lista */}
      <TouchableOpacity style={styles.dropdown} onPress={() => setAberto(!aberto)}>
        <Text>{tipoNome} ▾ </Text>
      </TouchableOpacity>


      {/* opcoes: so aparecem quando aberto = true */}
      {aberto && (
        <View style={styles.opcoes}>
          <TouchableOpacity
            style={styles.opcao}
            onPress={() => escolher('', 'Todos os tipos')}
          >
            
          </TouchableOpacity>

          {(tipos || []).map((t) => (
            <TouchableOpacity
              key={t._id}
              style={styles.opcao}
              onPress={() => escolher(t._id, t.tipo)}
            >
              <Text>{t.tipo}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
      </View>

      <FlatList
        data={produtosFiltrados} //o array de produtos que vem do store
        keyExtractor={(item) => item._id} // cada item tem um id único que é usado como chave
        ListEmptyComponent={<Text style={styles.vazio}>Sem produtos.</Text>}
        renderItem={({ item }) => ( // desenha o produto na lista. Quando clica vai para a tela de detalhes do produto
          <TouchableOpacity // significa que é clicável
            style={styles.item}
            onPress={() => navigation.navigate('DetalheProduto', { produto: item })} // envia o produto para a tela de detalhes
          >
            <Text>{item.nome}</Text> {/* // é pra mostrar o nome do produto na lista */}
          </TouchableOpacity>
        )}
      ></FlatList>
    </View>
  );
}

//temos de fazer um css pra tirar isto daqui e dos screens
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, textAlign: 'center', marginTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  dropdownWrapper: {
  zIndex: 10,       // iOS: fica por cima da lista
  marginBottom: 8,
},
dropdown: {
  padding: 12,
  borderWidth: 1,
  borderColor: '#999',
  borderRadius: 6,
  backgroundColor: '#fff',
},
opcoes: {
  position: 'absolute', // sai do fluxo: não empurra a lista
  top: '100%',          // logo abaixo do botão
  left: 0,
  right: 0,
  zIndex: 10,
  elevation: 5,         // Android: fica por cima da lista
  backgroundColor: '#fff', // sem isto, a lista vê-se por trás
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 6,
  marginTop: 4,
},
  opcao: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  item: { padding: 12, borderBottomWidth: 1, borderColor: '#ddd' },
  vazio: { textAlign: 'center', marginTop: 24 },
});