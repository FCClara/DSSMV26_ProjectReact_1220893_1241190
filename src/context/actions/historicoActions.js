import { fetchHistorico } from '../../services/historicoApi';

const historicoLoading = () => ({ type: 'HISTORICO_LOADING' });
const historicoLoaded = (data) => ({ type: 'HISTORICO_LOADED', payload: { data } });
const historicoError = (error) => ({ type: 'HISTORICO_ERROR', payload: { error } });

export async function carregarHistorico(dispatch) {
  dispatch(historicoLoading());
  try {
    dispatch(historicoLoaded(await fetchHistorico()));
  } catch (e) {
    dispatch(historicoError(e.message));
  }
}