import { BASE_URL, API_KEY } from '../config/apikeys';

//fetch é um get

export async function fetchHistorico() {
  const response = await fetch(`${BASE_URL}/historico?fetchchildren=true`, {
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

export async function postHistorico(registo) {
  const response = await fetch(`${BASE_URL}/historico`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-apikey': API_KEY },
    body: JSON.stringify(registo),
  });
  if (!response.ok)
    throw new Error(`Erro ${response.status}: ${await response.text()}`);
  return response.json();
}
