import { Link } from 'react-router-dom'
import { formatarPreco, trocarPorSubstituta } from '../utils.js'

export default function ProdutoCard({ produto, onExcluir }) {
  const esgotado = produto.estoque === 0

  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-white shadow">
      <div className="relative">
        <img
          src={produto.imagem}
          alt={produto.nome}
          onError={trocarPorSubstituta}
          loading="lazy"
          className="h-48 w-full object-cover"
        />
        {esgotado && (
          <span className="absolute left-2 top-2 rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">
            Esgotado
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg font-semibold">{produto.nome}</h2>
        <p className="text-xl font-bold text-indigo-700">{formatarPreco(produto.preco)}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Link
            to={`/produto/${produto.id}`}
            className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Ver detalhes
          </Link>
          <button
            type="button"
            onClick={() => onExcluir(produto)}
            className="rounded-md border border-red-600 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
          >
            Excluir
          </button>
        </div>
      </div>
    </article>
  )
}
