import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import './App.css'
import MainFooter from './common/MainFooter'
import MainHeader from './common/MainHeader'
import Inicio from './pages/Inicio'
import Ofertas from './pages/Ofertas'
import Perfil from './pages/Perfil'
import Configuracion from './pages/Configuracion'
import Videojuegos from './pages/Videojuegos'
import Carrito from './pages/Carrito'
import Noticias from './pages/Noticias'
import Soporte from './pages/Soporte'
import Biblioteca from './pages/Biblioteca'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

function AppContent() {


  return (
    <div className="flex flex-col min-h-screen">
      <MainHeader />

      <main className="flex-grow">
        <Routes>
          {/* Rutas PÚBLICAS - Accesibles sin login */}
          <Route path="/" element={<Navigate to="/inicio" replace />} />
          <Route path="/inicio" element={<Inicio />} />
          <Route path="/videojuegos" element={<Videojuegos />} />
          <Route path="/ofertas" element={<Ofertas />} />
          <Route path="/noticias" element={<Noticias />} />

          {/* Rutas PRIVADAS - Solo con login */}
          <Route path="/biblioteca" element={
            <PrivateRoute>
              <Biblioteca />
            </PrivateRoute>
          } />

          <Route path="/soporte" element={
            <PrivateRoute>
              <Soporte />
            </PrivateRoute>
          } />

          <Route path="/carrito" element={
            <PrivateRoute>
              <Carrito />
            </PrivateRoute>
          } />

          <Route path="/perfil" element={
            <PrivateRoute>
              <Perfil />
            </PrivateRoute>
          } />

          <Route path="/configuracion" element={
            <PrivateRoute>
              <Configuracion />
            </PrivateRoute>
          } />

          {/* Ruta 404 */}
          <Route path="*" element={<Navigate to="/inicio" replace />} />
        </Routes>
      </main>

      <MainFooter />
    </div>
  );
}

export default App;