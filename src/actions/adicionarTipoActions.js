import dispatcher from '../flux/dispatcher';
import ActionTypes from '../flux/actionTypes';
import { postTipo } from '../api/adicionarTipoApi';

// Cria o tipo na BD. Se o POST falhar, o erro sobe para o ecrã tratar.
export async function adicionarTipo(nome) {
  const tipo = await postTipo(nome);
  dispatcher.dispatch({ type: ActionTypes.TIPO_CREATED, tipo });
  return tipo;
}
