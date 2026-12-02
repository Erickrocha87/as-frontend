import { Link } from 'react-router-dom'
import useCarrinho from '../hooks/useCarrinho.js'
import { formatarPreco, trocarPorSubstituta } from '../utils.js'

export default function Carrinho() {
  const { itens, aviso, totalGeral, aumentar, diminuir, remover, limpar } = useCarrinho()

  if (itens.length === 0) {
    return (
      <div className="py-12 text-center">
        <h1 className="text-2xl font-bold">Carrinho</h1>
        <p className="mt-2 text-gray-600">Seu carrinho está vazio.</p>
        <Link to="/" className="mt-4 inline-block text-indigo-700 underline">Ver produtos</Link>
      </div>
    )
  }

  const btn = 'rounded-md border border-gray-300 px-3 py-1 font-bold hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40'

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Carrinho</h1>
      <div role="alert" className="mb-4 empty:hidden">
        {aviso && <p className="rounded-md bg-amber-50 p-3 font-medium text-amber-800">{aviso}</p>}
      </div>
      <ul className="space-y-4">
        {itens.map((item) => (
          <li key={item.id} className="flex flex-col gap-4 rounded-lg bg-white p-4 shadow sm:flex-row sm:items-center">
            <img
              src={item.imagem}
              alt={item.nome}
              onError={trocarPorSubstituta}
              className="h-24 w-full rounded object-cover sm:w-24"
            />
            <div className="flex-1">
              <h2 className="font-semibold">{item.nome}</h2>
              <p className="text-sm text-gray-600">Preço unitário: {formatarPreco(item.preco)}</p>
              <p className="text-sm text-gray-600">Estoque máximo: {item.estoque}</p>
              <p className="font-medium">Subtotal: {formatarPreco(item.preco * item.quantidade)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className={btn} onClick={() => diminuir(item.id)} disabled={item.quantidade <= 1} aria-label={`Diminuir quantidade de ${item.nome}`}>−</button>
              <span className="w-8 text-center" aria-label={`Quantidade: ${item.quantidade}`}>{item.quantidade}</span>
              <button type="button" className={btn} onClick={() => aumentar(item.id)} aria-label={`Aumentar quantidade de ${item.nome}`}>+</button>
              <button type="button" onClick={() => remover(item.id)} className="ml-2 rounded-md px-3 py-1 text-red-700 hover:bg-red-50">Remover</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-lg bg-white p-4 shadow sm:flex-row sm:items-center">
        <p className="text-xl font-bold">Total: {formatarPreco(totalGeral)}</p>
        <button type="button" onClick={limpar} className="rounded-md border border-red-600 px-4 py-2 font-medium text-red-700 hover:bg-red-50">
          Limpar carrinho
        </button>
      </div>
    </section>
  )
}
