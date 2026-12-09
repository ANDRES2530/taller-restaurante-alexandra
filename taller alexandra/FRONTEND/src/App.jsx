import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavbarMenu from './componentes/NavbarMenu';
import RutaProtegida from './componentes/RutaProtegida';
import Home from './pages/Home';
import Login from './pages/Login';
import Registro from './pages/Registro'
import Comidas from './pages/Comidas';
import DetalleComida from './pages/DetalleComida';
import CrearComida from './pages/CrearComida';
import EditarComida from './pages/EditarComida';
import './index.css';

function App() {
  return ( 
    <BrowserRouter>
      <NavbarMenu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registro />} />
        <Route path="/comidas" element={<Comidas />} />
        <Route path="/comidas/:id" element={<DetalleComida />} />
        <Route
          path="/comidas/nuevo"
          element={
            <RutaProtegida>
              <CrearComida />
            </RutaProtegida>
          }
        />
        <Route
          path="/comidas/editar/:id"
          element={
            <RutaProtegida>
              <EditarComida />
            </RutaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
