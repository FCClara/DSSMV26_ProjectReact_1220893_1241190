import { BASE_URL, API_KEY } from '../config/apikeys';

//fetch é um get

export async function fetchProdutos() {
  const response = await fetch(`${BASE_URL}/produto?fetchchildren=true`, {
    headers: {
      'Content-Type': 'application/json',
      'x-apikey': API_KEY,
      'cache-control': 'no-cache',
    },
  });

  if (!response.ok) {
    const body = await response.text();
    console.log('RestDB response:', response.status, body);
    throw new Error(`Erro ${response.status}: ${body}`);
  }
  return response.json(); // RestDB returns an array
}

export async function postProduto(produto){
  const response = await fetch(`${BASE_URL}/produto`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'x-apikey': API_KEY},
    body: JSON.stringify(produto),
  });
  if (!response.ok) throw new Error(`Erro ${response.status}: ${await response.text()}`);
  return response.json();
}

export async function fetchProduto(id) {
  const response = await fetch(`${BASE_URL}/produto/${id}`, {
    headers: { 'x-apikey': API_KEY, 'cache-control': 'no-cache' },
  });
  if (!response.ok)
    throw new Error(`Erro ${response.status}: ${await response.text()}`);
  return response.json();
}

export async function patchProduto(id, campos) {
  const response = await fetch(`${BASE_URL}/produto/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', 'x-apikey': API_KEY },
    body: JSON.stringify(campos),
  });
  if (!response.ok)
    throw new Error(`Erro ${response.status}: ${await response.text()}`);
  return response.json();
}