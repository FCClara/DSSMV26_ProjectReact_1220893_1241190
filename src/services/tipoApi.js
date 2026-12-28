import { BASE_URL, API_KEY } from '../config/apikeys';

// POST: cria um novo documento na coleção "tipo" do RestDB
export async function postTipo(nome) {
  const response = await fetch(`${BASE_URL}/tipo`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-apikey': API_KEY,
      'cache-control': 'no-cache',
    },
    body: JSON.stringify({ tipo: nome }), // o campo chama-se "tipo" (ver detalhesProduto.js: tipo.tipo)
  });

  if (!response.ok) {
    const body = await response.text();
    console.log('RestDB response:', response.status, body);
    throw new Error(`Erro ${response.status}: ${body}`);
  }
  return response.json(); // RestDB devolve o documento criado, já com o _id
}


export async function fetchTipos() {
  const response = await fetch(`${BASE_URL}/tipo`, {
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
  return response.json(); 
}