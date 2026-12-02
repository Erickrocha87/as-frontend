import { API_URL } from './api.js'

const BASE = `${API_URL}/produtos`

async function request(url, options) {
  const resposta = await fetch(url, options)
  if (resposta.status === 404) {
    const erro = new Error('Não encontrado')
    erro.status = 404
    throw erro
  }
  if (!resposta.ok) {
    throw new Error(`Erro na API (${resposta.status})`)
  }
  return resposta.status === 204 ? null : resposta.json()
}

export const listarProdutos = (signal) => request(BASE, { signal })

export const buscarProduto = (id, signal) =>
  request(`${BASE}/${encodeURIComponent(id)}`, { signal })

export const criarProduto = (produto) =>
  request(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  })

export const atualizarProduto = (id, produto) =>
  request(`${BASE}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  })

export const excluirProduto = (id) =>
  request(`${BASE}/${encodeURIComponent(id)}`, { method: 'DELETE' })
