import React, { useContext, useEffect, useState } from 'react';
import {ScrollView, View, Text, TextInput, StyleSheet, Button, Keyboard, TouchableOpacity} from 'react-native';
import AppContext from '../context/AppContext';
import { adicionarProduto } from '../context/actions/produtosActions';
import { carregarFornecedor } from '../context/actions/fornecedorActions';
import { carregarTipos } from '../context/actions/tiposActions';

const camposVazios = { nome: '', preco: '', armazem: '', montra:'', tipo:'', fornecedor:''};

export default function CriarProduto() {

    const {state, dispatch} = useContext(AppContext);
    const [form, setForm] = useState(camposVazios);
    const [saving, setSaving] = useState(false);
    const [mensagem, setMensagem] = useState('');


    const { data: tipos, loading: loadingTipos, error: errorTipos } = state.tipos;
    const { data: fornecedores, loading: loadingFornecedores, error: errorFornecedores } = state.fornecedores;
    
    const [abertoTipo, setAbertoTipo] = useState(false);
    const [abertoFornecedor, setAbertoFornecedor] = useState(false);
    
    useEffect(() => {
        carregarTipos(dispatch);
        carregarFornecedor(dispatch);
    }, [dispatch]);

    const mudar = (campo) => (valor) => setForm((f) => ({...f, [campo]: valor}));

    const guardar = async () => {
        const preco = Number(form.preco.replace(',','.'));
        const armazem = Number(form.armazem);
        const montra = Number(form.montra);
        const quantidadeValida = (n) => Number.isInteger(n) && n >= 0;

        if(!form.nome.trim() || !form.preco || !(preco >= 0) || !form.tipo|| !form.fornecedor
            ||!quantidadeValida(armazem) || !quantidadeValida(montra)) {
            setMensagem('Preenche todos os campos com valores válidos.');
            return;
        }

        setSaving(true);
        try{
            await adicionarProduto({
                nome: form.nome.trim(),
                preco,
                quantidadeArmazem: armazem,
                quantidadeMontra: montra,
                tipo: [form.tipo],
                fornecedor: [form.fornecedor],
            }, dispatch);
            setForm(camposVazios);
            setMensagem('Produto criado.');
        } catch (e) {
            console.log('Erro ao criar produto:', e);
            setMensagem(e.message);
        } finally {
            setSaving(false);
        }
    };

    const tipoNome = tipos.find((t) => t._id === form.tipo)?.tipo ?? 'Escolhe um tipo';

    const escolherTipo = (id) => {
        mudar('tipo')(id);
        setAbertoTipo(false);        
    };

    const fornecedorNome = fornecedores.find((f) => f._id === form.fornecedor)?.nome ?? 'Escolhe um fornecedor';
    
    const escolherFornecedor = (id) => {
        mudar('fornecedor')(id);
        setAbertoFornecedor(false);        
    };

    const campo = (chave, placeholder, keyboardType) => (
        <TextInput style={styles.input} placeholder={placeholder} keyboardType={keyboardType}
        value={form[chave]} onChangeText={mudar(chave)} />
    );

    const opcoes = (chave, lista, etiqueta) => lista.map((item) => (
    <Button key={item._id} title={`${form[chave] === item._id ? '✓ ' : ''}${item[etiqueta]}`}
      onPress={() => mudar(chave)(item._id)} />
    ));

    return(
        <ScrollView contentContainerStyle={styles.container}>
            {campo('nome', 'Nome')}
            {campo('preco', 'Preço', 'decimal-pad')}
            {campo('armazem', 'Quantidade no armazem', 'number-pad')}
            {campo('montra', 'Quantidade na montra', 'number-pad')}
            <Text>Tipo</Text>
            <View style={styles.dropdownWrapper}>
                <TouchableOpacity style={styles.dropdown} onPress={() => setAbertoTipo(!abertoTipo)}>
                    <Text>{tipoNome} ▾</Text>
                </TouchableOpacity>
                {abertoTipo && (
                    <View style={styles.opcoes}>
                        {tipos.map((t) => (
                            <TouchableOpacity key={t._id} style={styles.opcao} onPress={() => escolherTipo(t._id)}>
                                <Text>{t.tipo}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </View>
            <Text>Fornecedor</Text>
             <View style={styles.dropdownWrapper}>
                <TouchableOpacity style={styles.dropdown} onPress={() => setAbertoFornecedor(!abertoFornecedor)}>
                    <Text>{fornecedorNome} ▾</Text>
                </TouchableOpacity>
                {abertoFornecedor && (
                    <View style={styles.opcoes}>
                        {fornecedores.map((f) => (
                            <TouchableOpacity key={f._id} style={styles.opcao} onPress={() => escolherFornecedor(f._id)}>
                                <Text>{f.nome}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </View>
            <Text>{state.tipos.error || state.fornecedores.error || mensagem}</Text>
            <Button title={saving ? 'A guardar...': 'Guardar'} onPress={guardar} disabled={saving}/>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10 },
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