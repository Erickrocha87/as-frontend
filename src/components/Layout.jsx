import { NavLink, Outlet } from 'react-router-dom'
import useCarrinho from '../hooks/useCarrinho.js'

const linkClasses = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-indigo-700 text-white' : 'text-indigo-100 hover:bg-indigo-500 hover:text-white'
  }`

export default function Layout() {
  const { totalItens } = useCarrinho()

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <header className="bg-indigo-600 shadow">
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3"
        >
          <span className="text-lg font-bold text-white">Mini Loja</span>
          <div className="flex flex-wrap gap-1">
            <NavLink to="/" end className={linkClasses}>Home</NavLink>
            <NavLink to="/carrinho" className={linkClasses}>
              Carrinho
              <span
                className="ml-2 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-indigo-700"
                aria-label={`${totalItens} itens no carrinho`}
              >
                {totalItens}
              </span>
            </NavLink>
            <NavLink to="/cadastro" className={linkClasses}>Novo produto</NavLink>
          </div>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>
      <footer className="py-4 text-center text-sm text-gray-500">
        Mini E-commerce · Aplicações Frontend
      </footer>
    </div>
  )
}
