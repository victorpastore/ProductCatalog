import React, { useEffect, useState } from 'react'
import { getProducts, createProduct } from './api'

export default function App() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({ name: '', price: '', category: '' })
  const [error, setError] = useState(null)

  const load = async () => {
    try {
      const data = await getProducts()
      setProducts(data)
    } catch (e) {
      setError('Falha ao carregar produtos')
    }
  }

  useEffect(() => { load() }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    const price = parseFloat(form.price)
    if (isNaN(price) || price <= 0) { setError('Preço inválido'); return }
    try {
      await createProduct({ name: form.name, price, category: form.category })
      setForm({ name: '', price: '', category: '' })
      await load()
    } catch (e) {
      setError('Falha ao criar produto')
    }
  }

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Cadastro de Produtos</h1>

      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, marginBottom: 24 }}>
        <input placeholder="Nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Preço" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        <input placeholder="Categoria" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
        <button type="submit">Adicionar</button>
        {error && <div style={{ color: 'red' }}>{error}</div>}
      </form>

      <h2>Produtos</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Categoria</th>
            <th>ID</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.category}</td>
              <td>{p.id}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}