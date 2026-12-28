import dispatcher from '../flux/dispatcher';
import ActionTypes from '../flux/actionTypes';
import { fetchProdutos } from '../services/produtosApi';

export async function carregarProdutos() {
  dispatcher.dispatch({ type: ActionTypes.PRODUTOS_LOADING });

  try {
    const produtos = await fetchProdutos();
    dispatcher.dispatch({ type: ActionTypes.PRODUTOS_LOADED, produtos });
  } catch (error) {
    dispatcher.dispatch({ type: ActionTypes.PRODUTOS_ERROR, error: error.message });
  }
}

/*
export async function adicionarProduto(nome){
  const nomeFornecedor = await postFornecedor(nome);
  dispatcher.dispatch({type: ActionTypes.FORNECEDOR_CREATED, nomeFornecedor});
  return nomeFornecedor;
}*/
