import { Link, useParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Loading from '../components/Loading.jsx'
import useCarrinho from '../hooks/useCarrinho.js'
import useFetch from '../hooks/useFetch.js'
import { buscarProduto } from '../services/produtosService.js'
import { formatarPreco, trocarPorSubstituta } from '../utils.js'

export default function ProdutoDetalhes() {
  const { id } = useParams()
  const { data: produto, loading, error, reload } = useFetch((signal) => buscarProduto(id, signal), [id])
  const { adicionar, quantidadeDoProduto, aviso } = useCarrinho()

  if (loading) return <Loading texto="Carregando produto..." />

  if (error?.status === 404) {
    return (
      <div role="alert" className="py-12 text-center">
        <h1 className="text-2xl font-bold">Produto não encontrado</h1>
        <p className="mt-2 text-gray-600">O produto solicitado não existe.</p>
        <Link to="/" className="mt-4 inline-block text-indigo-700 underline">Voltar para a Home</Link>
      </div>
    )
  }
  if (error) return <ErrorMessage mensagem="Não foi possível carregar o produto." onRetry={reload} />

  const noCarrinho = quantidadeDoProduto(produto.id)
  const esgotado = produto.estoque === 0
  const maximo = !esgotado && noCarrinho >= produto.estoque

  return (
    <article className="grid gap-6 rounded-lg bg-white p-4 shadow md:grid-cols-2 md:p-6">
      <img
        src={produto.imagem}
        alt={produto.nome}
        onError={trocarPorSubstituta}
        className="w-full rounded-lg object-cover"
      />
      <div className="flex flex-col gap-3">
        <Link to="/" className="text-sm text-indigo-700 underline">← Voltar</Link>
        <h1 className="text-2xl font-bold">{produto.nome}</h1>
        <p className="text-gray-700">{produto.descricao}</p>
        <p className="text-3xl font-bold text-indigo-700">{formatarPreco(produto.preco)}</p>
        <p className={esgotado ? 'font-semibold text-red-600' : 'text-gray-700'}>
          {esgotado ? 'Esgotado' : `Estoque: ${produto.estoque} unidade(s)`}
        </p>
        <button
          type="button"
          onClick={() => adicionar(produto)}
          disabled={esgotado || maximo}
          className="rounded-md bg-indigo-600 px-4 py-3 font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-400 sm:w-fit"
        >
          Adicionar ao carrinho
        </button>
        {maximo && (
          <p role="alert" className="text-sm font-medium text-amber-700">Estoque máximo atingido</p>
        )}
        {aviso && !maximo && (
          <p role="alert" className="text-sm font-medium text-amber-700">{aviso}</p>
        )}
        {noCarrinho > 0 && (
          <p className="text-sm text-gray-600">
            {noCarrinho} no carrinho · <Link to="/carrinho" className="text-indigo-700 underline">ver carrinho</Link>
          </p>
        )}
      </div>
    </article>
  )
}
