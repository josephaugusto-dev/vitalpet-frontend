import { Routes, Route } from 'react-router-dom';

import Home from '../pages/Home';
import Sobre from '../pages/Sobre';
import Servicos from '../pages/Servicos';
import Contato from '../pages/Contato';
import Agendamento from '../pages/Agendamento';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/servicos" element={<Servicos />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="/agendamento" element={<Agendamento />} />
    </Routes>
  );
}

export default AppRoutes;