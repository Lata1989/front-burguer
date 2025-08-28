import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from '../pages/Home';
import { About } from '../pages/About';
import { Contact } from '../pages/Contact';
import { RealizarPedido } from '../pages/RealizarPedido.jsx';
import { PedidosFinalizados } from '../pages/PedidosFinalizados';
import MainLayout from '../layout/MainLayout';
import { PedidosEnEspera } from '../pages/PedidosEnEspera.jsx';


export default function AppRouter() {
    return (
        <Router>
            <Routes>
                {/* Grupo de rutas con el mismo Layout */}
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/realizar_pedido" element={<RealizarPedido />} />
                    <Route path="/pedidos_en_espera" element={<PedidosEnEspera />} />
                    <Route path="/pedidos_finalizados" element={<PedidosFinalizados />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
                </Route>
            </Routes>
        </Router>
    );
}
