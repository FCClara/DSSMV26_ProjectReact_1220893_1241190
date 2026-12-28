import { postFornecedor} from '../../services/fornecedorApi';

const fornecedorCreated = (fornecedor) => ({
  type: 'FORNECEDOR_CREATED',
  payload:{ fornecedor},
});

export async function adicionarFornecedor(nome, dispatch) {
  const fornecedor = await postFornecedor(nome);
  dispatch(fornecedorCreated(fornecedor));
  return fornecedor;
}
