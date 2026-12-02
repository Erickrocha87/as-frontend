import { useEffect, useRef } from 'react'

export default function ConfirmDialog({ titulo, mensagem, onConfirmar, onCancelar, carregando }) {
  const cancelarRef = useRef(null)

  useEffect(() => {
    cancelarRef.current?.focus()
    const aoTeclar = (e) => e.key === 'Escape' && onCancelar()
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [onCancelar])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-titulo"
        aria-describedby="confirm-msg"
        className="w-full max-w-sm rounded-lg bg-white p-6 shadow-xl"
      >
        <h2 id="confirm-titulo" className="text-lg font-bold">{titulo}</h2>
        <p id="confirm-msg" className="mt-2 text-gray-700">{mensagem}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            ref={cancelarRef}
            type="button"
            onClick={onCancelar}
            className="rounded-md border border-gray-300 px-4 py-2 hover:bg-gray-100"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirmar}
            disabled={carregando}
            className="rounded-md bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700 disabled:opacity-60"
          >
            {carregando ? 'Excluindo...' : 'Excluir'}
          </button>
        </div>
      </div>
    </div>
  )
}
