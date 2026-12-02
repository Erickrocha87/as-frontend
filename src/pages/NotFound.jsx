import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="text-6xl font-bold text-indigo-600">404</p>
      <h1 className="mt-2 text-2xl font-bold">Página não encontrada</h1>
      <Link to="/" className="mt-4 inline-block text-indigo-700 underline">Voltar para a Home</Link>
    </div>
  )
}
