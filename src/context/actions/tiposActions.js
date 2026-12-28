import { fetchTipos, postTipo } from '../../services/tipoApi';

const tiposLoading = () => ({ type: 'TIPOS_LOADING' });
const tiposLoaded = (data) => ({ type: 'TIPOS_LOADED', payload: { data } });
const tiposError = (error) => ({ type: 'TIPOS_ERROR', payload: { error } });
const tipoCreated = (tipo) => ({ type: 'TIPOS_CREATED', payload: { tipo } });

export async function carregarTipos(dispatch) {
  dispatch(tiposLoading());
  try {
    dispatch(tiposLoaded(await fetchTipos()));
  } catch (e) {
    dispatch(tiposError(e.message));
  }
}

// Se o POST falhar, o erro sobe para o ecrã tratar.
export async function adicionarTipo(nome, dispatch) {
  const tipo = await postTipo(nome);
  dispatch(tipoCreated(tipo));
  return tipo;
}