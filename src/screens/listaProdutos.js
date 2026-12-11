import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity,
} from 'react-native';
import produtosStore from '../store/produtosStore'; //guarda o estado da lista de produtos
import { carregarProdutos } from '../actions/produtosActions'; //vai buscar ao api

export default function ListaProdutos({ navigation }) {
  // initializa como null, depois vai buscar o estado do store
  //e quando muda o screen da reload
  const [state, setState] = useState(produtosStore.getState()); 

  useEffect(() => {
    //dispara a action. Ela envia PRODUTOS_LOADING, faz o pedido à API e envia PRODUTOS_LOADED
    const unsubscribe = produtosStore.subscribe(() => 
      setState(produtosStore.getState())
    );
    carregarProdutos(); // fires the action
    return unsubscribe; // pra nao ouvir mais o store
  }, []);

  //so separa o objeto em três variáveis para facilitar o uso
  const { produtos, loading, error } = state;

  //se estiver a carregar mostra uma rodinha 
  if (loading) return <ActivityIndicator style={styles.center} size="large" />;
  //mostra o erro se houver
  if (error) return <Text style={styles.center}>Erro: {error}</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Produtos</Text>
      <FlatList
        data={produtos} //o array de produtos que vem do store
        keyExtractor={(item) => item._id} // cada item tem um id único que é usado como chave
        renderItem={({ item }) => ( // desenha o produto na lista. Quando clica vai para a tela de detalhes do produto
          <TouchableOpacity // significa que é clicável
            style={styles.item}
            onPress={() => navigation.navigate('DetalheProduto', { produto: item })} // envia o produto para a tela de detalhes
          >
             <Text>{item.nome}</Text> {/* // é pra mostrar o nome do produto na lista */}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

//temos de fazer um css pra tirar isto daqui e dos screens

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, textAlign: 'center', marginTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  item: { padding: 12, borderBottomWidth: 1, borderColor: '#ddd' },
});