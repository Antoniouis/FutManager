import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Inicio from './pages/Inicio';
import Equipos from './pages/Equipos';
import Jugadores from './pages/Jugadores';
import CartasFUT from './pages/CartasFUT';
import Tests from './pages/Tests';
import AgentesIA from './pages/AgentesIA';
import PlantillaTactical from './pages/PlantillaTactical';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Inicio />} />
          <Route path="equipos" element={<Equipos />} />
          <Route path="equipos/:id/plantilla" element={<PlantillaTactical />} />
          <Route path="jugadores" element={<Jugadores />} />
          <Route path="cartas" element={<CartasFUT />} />
          <Route path="tests" element={<Tests />} />
          <Route path="agentes" element={<AgentesIA />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
