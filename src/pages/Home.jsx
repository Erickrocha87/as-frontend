import { useState } from 'react'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Loading from '../components/Loading.jsx'
import ProdutoCard from '../components/ProdutoCard.jsx'
import useCarrinho from '../hooks/useCarrinho.js'
import useFetch from '../hooks/useFetch.js'
import { excluirProduto, listarProdutos } from '../services/produtosService.js'

export default function Home() {
  const { data: produtos, loading, error, reload, setData } = useFetch(listarProdutos)
  const { remover } = useCarrinho()
  const [alvo, setAlvo] = useState(null)
  const [excluindo, setExcluindo] = useState(false)
  const [erroExclusao, setErroExclusao] = useState('')

  async function confirmarExclusao() {
    setExcluindo(true)
    setErroExclusao('')
    try {
      await excluirProduto(alvo.id)
      remover(alvo.id)
      setData((lista) => lista.filter((p) => String(p.id) !== String(alvo.id)))
      setAlvo(null)
    } catch {
      setErroExclusao('Não foi possível excluir o produto. Tente novamente.')
      setAlvo(null)
    } finally {
      setExcluindo(false)
    }
  }

  if (loading) return <Loading texto="Carregando produtos..." />
  if (error) return <ErrorMessage mensagem="Não foi possível carregar os produtos." onRetry={reload} />

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Produtos</h1>
      {erroExclusao && (
        <p role="alert" className="mb-4 rounded-md bg-red-50 p-3 text-red-700">{erroExclusao}</p>
      )}
      {produtos.length === 0 ? (
        <p className="py-12 text-center text-gray-600">Nenhum produto cadastrado ainda.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {produtos.map((p) => (
            <ProdutoCard key={p.id} produto={p} onExcluir={setAlvo} />
          ))}
        </div>
      )}
      {alvo && (
        <ConfirmDialog
          titulo="Excluir produto"
          mensagem={`Tem certeza que deseja excluir "${alvo.nome}"? Esta ação não pode ser desfeita.`}
          onConfirmar={confirmarExclusao}
          onCancelar={() => setAlvo(null)}
          carregando={excluindo}
        />
      )}
    </section>
  )
}
