import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ListaProdutos from './components/ListaProdutos';
import DetalhesProduto from './pages/DetalhesProduto';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<ListaProdutos />} />
          <Route path="/produtos/:id" element={<DetalhesProduto />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
