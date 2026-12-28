import { fetchProdutos } from '../../services/produtosApi';

const produtosLoading = () => ({ type: 'PRODUTOS_LOADING' });
const produtosLoaded = (data) => ({ type: 'PRODUTOS_LOADED', payload: { data } });
const produtosError = (error) => ({ type: 'PRODUTOS_ERROR', payload: { error } });

export async function carregarProdutos(dispatch) {
  dispatch(produtosLoading());
  try {
    dispatch(produtosLoaded(await fetchProdutos()));
  } catch (e) {
    dispatch(produtosError(e.message));
  }
}