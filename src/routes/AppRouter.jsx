import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import {Home} from '../pages/Home';
import {About} from '../pages/About';
import {Contact} from '../pages/Contact';
import MainLayout from '../layout/MainLayout';

export default function AppRouter() {
  return (
    <Router>
      <Routes>
        {/* Grupo de rutas con el mismo Layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
        </Route>
      </Routes>
    </Router>
  );
}
