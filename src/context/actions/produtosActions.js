import { fetchProdutos, postProduto } from '../../services/produtosApi';

const produtosLoading = () => ({ type: 'PRODUTOS_LOADING' });
const produtosLoaded = (data) => ({ type: 'PRODUTOS_LOADED', payload: { data } });
const produtosError = (error) => ({ type: 'PRODUTOS_ERROR', payload: { error } });
const produtoCreated = (produto) => ({ type: 'PRODUTO_CREATED', payload: { produto } });

export async function carregarProdutos(dispatch) {
  dispatch(produtosLoading());
  try {
    dispatch(produtosLoaded(await fetchProdutos()));
  } catch (e) {
    dispatch(produtosError(e.message));
  }
}

export async function adicionarProduto(produto, dispatch) {
  const criado = await postProduto(produto);
  dispatch({ type: 'PRODUTO_CREATED', payload: { produto: criado } });
}