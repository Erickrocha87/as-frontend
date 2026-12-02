import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProdutoForm from '../components/ProdutoForm.jsx'
import { criarProduto } from '../services/produtosService.js'

export default function Cadastro() {
  const navigate = useNavigate()
  const [enviando, setEnviando] = useState(false)
  const [erroEnvio, setErroEnvio] = useState('')

  async function salvar(dados) {
    setEnviando(true)
    setErroEnvio('')
    try {
      await criarProduto(dados)
      navigate('/')
    } catch {
      setErroEnvio('Não foi possível cadastrar o produto. Verifique a conexão com a API e tente novamente.')
      setEnviando(false)
    }
  }

  return (
    <section className="mx-auto max-w-xl">
      <h1 className="mb-4 text-2xl font-bold">Novo produto</h1>
      <ProdutoForm onSubmit={salvar} enviando={enviando} erroEnvio={erroEnvio} textoBotao="Cadastrar" />
    </section>
  )
}
