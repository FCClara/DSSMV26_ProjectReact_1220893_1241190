import dispatcher from '../flux/dispatcher';
import ActionTypes from '../flux/actionTypes';
import { postTipo, fetchTipos } from '../services/tipoApi';


// Cria o tipo na BD. Se o POST falhar, o erro sobe para o ecrã tratar.
export async function adicionarTipo(nome) {
  const tipo = await postTipo(nome);
  dispatcher.dispatch({ type: ActionTypes.TIPOS_CREATED, tipo });
  return tipo;
}

export async function carregarTipos() {
  dispatcher.dispatch({ type: ActionTypes.TIPOS_LOADING });
  
    try {
      const tipos = await fetchTipos();
      dispatcher.dispatch({ type: ActionTypes.TIPOS_LOADED, tipos });
    } catch (error) {
      dispatcher.dispatch({ type: ActionTypes.TIPOS_ERROR, error: error.message });
    }
  }
