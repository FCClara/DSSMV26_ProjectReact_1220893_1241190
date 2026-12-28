import {BASE_URL, API_KEY} from '../docs/apikeys';

// POST para a base de dados

export async function postFornecedor(nome){
  const response = await fetch(`${BASE_URL}/fornecedor`,{
    method: 'POST',
    headers:{
      'Content-Type': 'application/json',
      'x-apikey': API_KEY,
      'cache-control': 'no_cache',
    },
    body: JSON.stringify({nome}),
  });

  if (!response.ok){
    const body = await response.text();
    console.log('RestDB response:', response.status, body);
    throw new Error(`Erro ${response.status}: ${body}`);
  }
  return response.json();
}