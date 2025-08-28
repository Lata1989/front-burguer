import { Link, Outlet } from 'react-router-dom';

export default function MainLayout() {
    return (
        <div>
            <nav style={{ display: 'flex', gap: '10px', padding: '10px', background: '#eee' }}>
                <Link to="/">Inicio</Link>
                <Link to="/realizar_pedido">Realizar pedido</Link>
                <Link to="/pedidos_en_espera">Pedidos en espera</Link>
                <Link to="/pedidos_finalizados">Pedido finalizados</Link>
                <Link to="/about">Acerca</Link>
                <Link to="/contact">Contacto</Link>
            </nav>
            <main style={{ padding: '20px' }}>
                <Outlet />
            </main>
        </div>
    );
}
