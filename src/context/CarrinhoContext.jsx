import { createContext, useState } from 'react'

export const CarrinhoContext = createContext(null)

const mesmoId = (a, b) => String(a) === String(b)

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([])
  const [aviso, setAviso] = useState('')

  function adicionar(produto) {
    const existente = itens.find((i) => mesmoId(i.id, produto.id))
    const atual = existente ? existente.quantidade : 0
    if (produto.estoque <= 0) {
      setAviso(`"${produto.nome}" está esgotado.`)
      return false
    }
    if (atual >= produto.estoque) {
      setAviso(`Estoque máximo atingido para "${produto.nome}" (${produto.estoque}).`)
      return false
    }
    setAviso('')
    setItens((prev) =>
      existente
        ? prev.map((i) =>
            mesmoId(i.id, produto.id)
              ? { ...i, quantidade: i.quantidade + 1, estoque: produto.estoque }
              : i,
          )
        : [
            ...prev,
            {
              id: produto.id,
              nome: produto.nome,
              preco: produto.preco,
              imagem: produto.imagem,
              estoque: produto.estoque,
              quantidade: 1,
            },
          ],
    )
    return true
  }

  function aumentar(id) {
    const item = itens.find((i) => mesmoId(i.id, id))
    if (!item) return
    if (item.quantidade >= item.estoque) {
      setAviso(`Estoque máximo atingido para "${item.nome}" (${item.estoque}).`)
      return
    }
    setAviso('')
    setItens((prev) =>
      prev.map((i) => (mesmoId(i.id, id) ? { ...i, quantidade: i.quantidade + 1 } : i)),
    )
  }

  function diminuir(id) {
    setAviso('')
    setItens((prev) =>
      prev.map((i) =>
        mesmoId(i.id, id) && i.quantidade > 1 ? { ...i, quantidade: i.quantidade - 1 } : i,
      ),
    )
  }

  function remover(id) {
    setAviso('')
    setItens((prev) => prev.filter((i) => !mesmoId(i.id, id)))
  }

  function limpar() {
    setAviso('')
    setItens([])
  }

  function quantidadeDoProduto(id) {
    return itens.find((i) => mesmoId(i.id, id))?.quantidade ?? 0
  }

  const totalItens = itens.reduce((soma, i) => soma + i.quantidade, 0)
  const totalGeral = itens.reduce((soma, i) => soma + i.quantidade * i.preco, 0)

  const value = {
    itens, aviso, setAviso, totalItens, totalGeral,
    adicionar, aumentar, diminuir, remover, limpar, quantidadeDoProduto,
  }

  return <CarrinhoContext.Provider value={value}>{children}</CarrinhoContext.Provider>
}
