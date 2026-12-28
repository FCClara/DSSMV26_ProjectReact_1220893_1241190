import dispatcher from '../flux/dispatcher';
import ActionTypes from '../flux/actionTypes';
import { fetchHistorico } from '../services/historicoApi';

export async function carregarHistorico() {
  dispatcher.dispatch({ type: ActionTypes.HISTORICO_LOADING });

  try {
    const historico = await fetchHistorico();
    dispatcher.dispatch({ type: ActionTypes.HISTORICO_LOADED, historico });
  } catch (error) {
    dispatcher.dispatch({ type: ActionTypes.HISTORICO_ERROR, error: error.message });
  }
}