import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import Paquetes from './pages/Paquetes';
import PaqueteDetalle from './pages/PaqueteDetalle';
import FloatingWhatsApp from './components/FloatingWhatsApp'; // Cambiamos la importación

// Componente para resetear el scroll al cambiar de página
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Si la ruta contiene un hash (como #nosotros), no forzamos el scroll al top 0 
    // de inmediato para permitir que la lógica del Navbar funcione.
    // Pero para rutas limpias (como /paquete/1), subimos al inicio.
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};




function App() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <ScrollToTop />
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/paquetes" element={<Paquetes />} />
          <Route path="/paquete/:id" element={<PaqueteDetalle />} />


        </Routes>
      </Box>
      <Footer />
      
      {/* Usamos nuestro componente personalizado en lugar del paquete externo */}
      <FloatingWhatsApp />
    </Box>
  );
}

export default App;