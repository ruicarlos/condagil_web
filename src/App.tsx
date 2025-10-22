// src/App.tsx
import { Routes, Route } from 'react-router-dom'
import Acesso from './pages/Acesso'

function App() {
  return (
    <Routes>
      <Route path="/acesso" element={<Acesso />} />
      <Route path="/encomendas" element={<div>Página de Gestão de Encomendas</div>} />
      <Route path="/comunicacao" element={<div>Página de Canal de Comunicação</div>} />
      <Route path="/contatos" element={<div>Página de Gestão de Contatos</div>} />
      <Route path="/manutencoes" element={<div>Página de Gestão de Manutenções</div>} />
      <Route path="/chamados" element={<div>Página de Gestão de Chamados</div>} />
      <Route path="/reunioes" element={<div>Página de Gestão de Reuniões</div>} />
    </Routes>
  )
}

export default App