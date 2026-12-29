import {BASE_URL, API_KEY} from '../config/apikeys';

// POST para a base de dados

export async function postFornecedor(nome){
  const response = await fetch(`${BASE_URL}/fornecedor`,{
    method: 'POST',
    headers:{
      'Content-Type': 'application/json',
      'x-apikey': API_KEY,
      'cache-control': 'no-cache',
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

export async function fetchFornecedores() {
  const response = await fetch(`${BASE_URL}/fornecedor`, {
    headers: { 'x-apikey': API_KEY, 'cache-control': 'no-cache' },
  });
  if (!response.ok) throw new Error(`Erro ${response.status}: ${await response.text()}`);
  return response.json();
}