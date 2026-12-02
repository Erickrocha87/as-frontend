import { useRef, useState } from 'react'

const VAZIO = { nome: '', descricao: '', preco: '', imagem: '', estoque: '' }

const CAMPOS = ['nome', 'descricao', 'preco', 'imagem', 'estoque']

export function validar(v) {
  const erros = {}
  if (v.nome.trim().length < 3) erros.nome = 'O nome é obrigatório e deve ter pelo menos 3 caracteres.'
  if (!v.descricao.trim()) erros.descricao = 'A descrição é obrigatória.'
  const preco = Number(v.preco)
  if (v.preco === '' || Number.isNaN(preco) || preco <= 0) erros.preco = 'Informe um preço válido, maior que zero.'
  if (!/^https?:\/\//i.test(v.imagem.trim())) erros.imagem = 'A URL da imagem é obrigatória e deve começar com http:// ou https://.'
  const estoque = Number(v.estoque)
  if (v.estoque === '' || !Number.isInteger(estoque) || estoque < 0) erros.estoque = 'O estoque deve ser um número inteiro maior ou igual a zero.'
  return erros
}

export default function ProdutoForm({ inicial = VAZIO, onSubmit, enviando, erroEnvio, textoBotao = 'Salvar' }) {
  const [valores, setValores] = useState(inicial)
  const [erros, setErros] = useState({})
  const refs = {
    nome: useRef(null),
    descricao: useRef(null),
    preco: useRef(null),
    imagem: useRef(null),
    estoque: useRef(null),
  }

  function alterar(e) {
    setValores((v) => ({ ...v, [e.target.name]: e.target.value }))
  }

  function enviar(e) {
    e.preventDefault()
    const novosErros = validar(valores)
    setErros(novosErros)
    const primeiro = CAMPOS.find((c) => novosErros[c])
    if (primeiro) {
      refs[primeiro].current?.focus()
      return
    }
    onSubmit({
      nome: valores.nome.trim(),
      descricao: valores.descricao.trim(),
      preco: Number(valores.preco),
      imagem: valores.imagem.trim(),
      estoque: Number(valores.estoque),
    })
  }

  function campo(name, label, props = {}, Tag = 'input') {
    const erro = erros[name]
    return (
      <div>
        <label htmlFor={name} className="mb-1 block text-sm font-medium">{label}</label>
        <Tag
          id={name}
          name={name}
          ref={refs[name]}
          value={valores[name]}
          onChange={alterar}
          aria-invalid={erro ? 'true' : 'false'}
          aria-describedby={erro ? `${name}-erro` : undefined}
          className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${
            erro
              ? 'border-red-500 focus:ring-red-400'
              : 'border-gray-300 focus:ring-indigo-400'
          }`}
          {...props}
        />
        {erro && (
          <p id={`${name}-erro`} role="alert" className="mt-1 text-sm text-red-600">{erro}</p>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={enviar} noValidate className="space-y-4 rounded-lg bg-white p-6 shadow">
      {campo('nome', 'Nome', { type: 'text' })}
      {campo('descricao', 'Descrição', { rows: 4 }, 'textarea')}
      {campo('preco', 'Preço (R$)', { type: 'number', step: '0.01', inputMode: 'decimal' })}
      {campo('imagem', 'URL da imagem', { type: 'text', placeholder: 'https://...' })}
      {campo('estoque', 'Estoque', { type: 'number', step: '1' })}

      {erroEnvio && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{erroEnvio}</p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {enviando ? 'Enviando...' : textoBotao}
      </button>
    </form>
  )
}
