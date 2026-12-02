export const formatarPreco = (valor) =>
  Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const IMAGEM_SUBSTITUTA =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#e5e7eb"/><text x="50%" y="50%" fill="#6b7280" font-family="sans-serif" font-size="20" text-anchor="middle" dominant-baseline="middle">Sem imagem</text></svg>',
  )

export function trocarPorSubstituta(evento) {
  evento.currentTarget.onerror = null
  evento.currentTarget.src = IMAGEM_SUBSTITUTA
}
