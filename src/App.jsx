//Componente raíz, maneja rutas, importa componentes o páginas, renderizar.

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HeaderComponent from './components/Header'
import Footer from './components/Footer'

import ContactoPage from './pages/ContactoPage';
import HomePage from './pages/HomePage';
import ServiciosPage from './pages/ServiciosPage';
import PreimpresionPage from './pages/PreImpresionPage';
import ImprentaPage from './pages/ImprentaPage';
import GranFormatoPage from './pages/GranFormatoPage';
import RotulacionPage from './pages/RotulacionPage';

function App() {


  return (
    <Router>
     <HeaderComponent/>
     <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path='/servicios' element={<ServiciosPage/>}/>
        <Route path="/contacto" element={<ContactoPage />} />
        <Route path='/servicios/preimpresion' element={<PreimpresionPage/>}/>
        <Route path='/servicios/imprenta' element={<ImprentaPage/>}/>
        <Route path='/servicios/GranFormato' element={<GranFormatoPage/>}/>
        <Route path='/servicios/Rotulacion' element={<RotulacionPage/>}/>
     </Routes>
     <Footer/>
    </Router>
  
  )
}

export default App
