import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity
} from 'react-native';
import produtosStore from '../store/produtosStore'; //guarda o estado da lista de produtos
import tiposStore from '../store/tiposStore';
import { carregarProdutos } from '../actions/produtosActions'; //vai buscar ao api
import { carregarTipos } from '../actions/tipoActions';


const getId = (tipos) => {
  const raw = Array.isArray(tipos) ? tipos[0] : tipos;
  return typeof raw === 'string' ? raw : raw?._id;
};

export default function ListaProdutos({ navigation }) {
  // initializa como null, depois vai buscar o estado do store
  //e quando muda o screen da reload
  const [stateProdutos, setStateProdutos] = useState(produtosStore.getState());
  const [stateTipos, setStateTipos] = useState(tiposStore.getState());

  const [tipoSelecionado, setTipoSelecionado] = useState(''); // '' = todos os tipos
  const [tipoNome, setTipoNome] = useState('Todos os Tipos'); // dropdown aberto ou fechado
  const [aberto, setAberto] = useState(false); // dropdown aberto ou fechado


  useEffect(() => {
    //dispara a action. Ela envia PRODUTOS_LOADING, faz o pedido à API e envia PRODUTOS_LOADED
    const unsubProdutos = produtosStore.subscribe(() =>
      setStateProdutos(produtosStore.getState())
    );
    carregarProdutos();
    const unsubTipos = tiposStore.subscribe(() =>
      setStateTipos(tiposStore.getState())
    );
    carregarTipos(); // fires the action*/
    return () => {
      unsubProdutos();
      unsubTipos();
    }; // pra nao ouvir mais o store
  }, []);

  //so separa o objeto em <três variáveis para facilitar o uso
  const { produtos, loading, error } = stateProdutos;
  const { tipos, loadingTipos, errorTipos } = stateTipos;

  //se estiver a carregar mostra uma rodinha 
  if (loading || loadingTipos) return <ActivityIndicator style={styles.center} size="large" />;
  
  //mostra o erro se houver
  if (error) return <Text style={styles.center}>Erro: {error}</Text>;
  
  //mostra o erro se houver
  if (errorTipos) return <Text style={styles.center}>Erro: {errorTipos}</Text>;

  const produtosFiltrados = tipoSelecionado
    ? produtos.filter((p) => getId(p.tipo) === tipoSelecionado)
    : produtos;
    

  const escolher = (id, tipo) => {
    setTipoSelecionado(id);
    setTipoNome(tipo);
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
            onPress={() => navigation.navigate('DetalheProduto', { produtos: item })} // envia o produto para a tela de detalhes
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