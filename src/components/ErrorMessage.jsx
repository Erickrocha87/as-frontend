export default function ErrorMessage({ mensagem, onRetry }) {
  return (
    <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-6 text-center">
      <p className="font-semibold text-red-800">{mensagem}</p>
      <p className="mt-1 text-sm text-red-700">
        Verifique se o JSON Server está rodando (npm run server).
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-md bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
        >
          Tentar novamente
        </button>
      )}
    </div>
  )
}
