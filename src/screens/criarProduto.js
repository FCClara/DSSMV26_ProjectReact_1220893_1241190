import React, { useContext, useEffect, useState } from 'react';
import {ScrollView, Text, TextInput, StyleSheet, Button, Keyboard} from 'react-native';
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
            {opcoes('tipo', state.tipos.data, 'tipo')}
            <Text>Fornecedor</Text>
            {opcoes('fornecedor', state.fornecedores.data, 'nome')}
            <Text>{state.tipos.error || state.fornecedores.error || mensagem}</Text>
            <Button title={saving ? 'A guardar...': 'Guardar'} onPress={guardar} disabled={saving}/>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10 },
});