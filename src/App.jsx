import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'

import Home from './pages/Home'
import Nosotros from './pages/Nosotros'
import Servicios from './pages/Servicios'
import Proyectos from './pages/Proyectos'
import Contacto from './pages/Contacto'

import Alucobond from './pages/materials/Alucobond'
import Fundermax from './pages/materials/Fundermax'
import Laminan from './pages/materials/Laminan'
import VidrioTemplado from './pages/materials/VidrioTemplado'
import VidrioCreudo from './pages/materials/VidrioCreudo'
import Alucobond3D from './pages/materials/Alucobond3D'
import TerrazoEpoxico from './pages/materials/TerrazoEpoxico'
import CubiertasTermoacusticas from './pages/materials/CubiertasTermoacusticas'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/alucobond" element={<Alucobond />} />
          <Route path="/fundermax" element={<Fundermax />} />
          <Route path="/laminan" element={<Laminan />} />
          <Route path="/vidrio-templado" element={<VidrioTemplado />} />
          <Route path="/vidrio-crudo" element={<VidrioCreudo />} />
          <Route path="/alucobond-3d" element={<Alucobond3D />} />
          <Route path="/terrazo-epoxico" element={<TerrazoEpoxico />} />
          <Route path="/cubiertas-termoacusticas" element={<CubiertasTermoacusticas />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename="/fyr24">
      <Layout />
    </BrowserRouter>
  )
}
