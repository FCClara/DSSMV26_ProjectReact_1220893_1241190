import dispatcher from '../flux/dispatcher'
import ActionTypes from '../flux/actionTypes';
import { postFornecedor } from '../services/fornecedorApi'

export async function adicionarFornecedor(nome){
  const nomeFornecedor = await postFornecedor(nome);
  dispatcher.dispatch({type: ActionTypes.FORNECEDOR_CREATED, nomeFornecedor});
  return nomeFornecedor;
}