const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5187';

export async function getProducts() {
  const res = await fetch(`${API_BASE}/produto`);
  if (!res.ok) throw new Error('Erro ao buscar produtos');
  return res.json();
}

export async function createProduct(product) {
  const res = await fetch(`${API_BASE}/produto`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  });
  if (!res.ok) throw new Error('Erro ao criar produto');
  return res.json();
}