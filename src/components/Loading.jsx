export default function Loading({ texto = 'Carregando...' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-gray-600">
      <span
        aria-hidden="true"
        className="h-6 w-6 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600"
      />
      <span>{texto}</span>
    </div>
  )
}
