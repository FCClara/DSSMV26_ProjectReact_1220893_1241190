import { postFornecedor, fetchFornecedores} from '../../services/fornecedorApi';

const fornecedorCreated = (fornecedor) => ({type: 'FORNECEDOR_CREATED',payload:{ fornecedor},});
const fornecedorLoading = () => ({ type: 'FORNECEDOR_LOADING' });
const fornecedorLoaded = (data) => ({ type: 'FORNECEDOR_LOADED', payload: { data } });
const fornecedorError = (error) => ({ type: 'FORNECEDOR_ERROR', payload: { error } });

export async function adicionarFornecedor(nome, dispatch) {
  const fornecedor = await postFornecedor(nome);
  dispatch(fornecedorCreated(fornecedor));
  return fornecedor;
}

export async function carregarFornecedor(dispatch) {
  dispatch(fornecedorLoading());
  try {
    dispatch(fornecedorLoaded(await fetchFornecedores()));
  } catch (e) {
    dispatch(fornecedorError(e.message));
  }
}

