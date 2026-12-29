import React, {useContext, useEffect, useState} from 'react';
import {View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity} from 'react-native';
import AppContext from '../context/AppContext';
import {carregarProdutos} from '../context/actions/produtosActions';

export default function ListaPrecos({navigation}) {

    const { state, dispatch } = useContext(AppContext);
    const { data: produtos, loading, error} = state.produtos;

    useEffect(() => {
        carregarProdutos(dispatch)
    }, [dispatch]);

    if (loading) return <ActivityIndicator style={styles.center} size="large"/>

    if (error) return <Text style={styles.center}>Error: {error}</Text>;

    return(
        <View style={styles.container}>
        <Text style={styles.title}>Lista de Preços</Text>
        <FlatList
            data={produtos} //o array de produtos que vem do store
            keyExtractor={(item) => item._id} // cada item tem um id único que é usado como chave
            renderItem={({ item }) => ( // desenha o produto na lista. Quando clica vai para a tela de detalhes do produto
            <TouchableOpacity // significa que é clicável
                style={styles.item}
                onPress={() => navigation.navigate('MudarPreco', { produto: item })} // envia o produto para a tela de detalhes
            >
                <View>
                <Text>{item.nome}</Text>
                <Text>{Number(item.preco).toFixed(2)} €</Text> {/* // é pra mostrar o preco do produto na lista */}</View>
            </TouchableOpacity>
            )}
        />
        </View>
    )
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