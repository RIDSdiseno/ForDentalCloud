import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      {/* Cualquier otra dirección muestra la portada en vez de una página en blanco. */}
      <Route path="*" element={<Landing />} />
    </Routes>
  )
}
