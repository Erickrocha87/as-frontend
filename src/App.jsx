import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import ProdutoDetalhes from './pages/ProdutoDetalhes.jsx'
import Carrinho from './pages/Carrinho.jsx'
import Cadastro from './pages/Cadastro.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/produto/:id" element={<ProdutoDetalhes />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
