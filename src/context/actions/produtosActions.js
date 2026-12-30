import {
  fetchProdutos,
  postProduto,
  fetchProduto,
  patchProduto,
} from '../../services/produtosApi';
import { postHistorico } from '../../services/historicoApi';

const produtosLoading = () => ({ type: 'PRODUTOS_LOADING' });
const produtosLoaded = data => ({ type: 'PRODUTOS_LOADED', payload: { data } });
const produtosError = error => ({ type: 'PRODUTOS_ERROR', payload: { error } });
const produtoCreated = produto => ({ type: 'PRODUTO_CREATED', payload: { produto }, });
const produtoUpdated = (id, campos) => ({ type: 'PRODUTO_UPDATED', payload: { id, campos }, });
const descricoes = {ENTRADA: 'Fornecedor -> Armazem', REPOR: 'Armazem -> Montra', LIXO: 'Montra -> Lixo'};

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
  dispatch(produtoCreated(criado));
}

// movimento: 'ENTRADA' (fornecedor -> armazém), 'REPOR' (armazém -> montra) ou 'LIXO' (montra -> lixo)
export function calcularMovimento(produto, movimento, quantidade) {
  if (!Number.isInteger(quantidade) || quantidade <= 0) {
    throw new Error('Introduz um número inteiro maior que zero.');
  }
  const armazem = Number(produto.quantidadeArmazem || 0);
  const montra = Number(produto.quantidadeMontra || 0);

  switch (movimento) {
    case 'ENTRADA':
      return { quantidadeArmazem: armazem + quantidade };
    case 'REPOR':
      if (quantidade > armazem)
        throw new Error(`Só existem ${armazem} no armazém.`);
      return {
        quantidadeArmazem: armazem - quantidade,
        quantidadeMontra: montra + quantidade,
      };
    case 'LIXO':
      if (quantidade > montra)
        throw new Error(`Só existem ${montra} na montra.`);
      return { quantidadeMontra: montra - quantidade };
    default:
      throw new Error('Movimento desconhecido.');
  }
}

// Se falhar, o erro sobe para o ecrã tratar.
export async function moverProduto(id, movimento, quantidade, dispatch) {
  const atual = await fetchProduto(id); // valida com o stock que está agora na base de dados
  const campos = calcularMovimento(atual, movimento, quantidade);
  await patchProduto(id, campos);
  dispatch(produtoUpdated(id, campos));

  try {
    await postHistorico({
      produto: [id],
      quantidade,
      descricao: descricoes[movimento],
    });
    return true;
  } catch (e) {
    console.log('Erro ao fazrer historico', e);
    return false;
  }
}