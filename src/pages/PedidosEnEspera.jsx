import { useState, useEffect } from 'react';

export const PedidosEnEspera = () => {
    const [pedidos, setPedidos] = useState([]);
    const [mensaje, setMensaje] = useState('');

    // Cargar pedidos en espera al montar el componente
    useEffect(() => {
        const fetchPedidos = async () => {
            try {
                const res = await fetch('http://localhost:4000/pedidos?estado=1');
                if (!res.ok) throw new Error('Error al obtener pedidos');
                const data = await res.json();
                setPedidos(data);
            } catch (error) {
                setMensaje('No se pudieron cargar los pedidos.');
            }
        };

        fetchPedidos();
    }, []);

    const marcarComoEntregado = async (id_estado_pedido) => {
        try {
            const res = await fetch(`http://localhost:4000/pedidos/${id_estado_pedido}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id_estado: 2, fecha_salida: new Date().toISOString() })
            });

            if (res.ok) {
                setPedidos(pedidos.filter(pedido => pedido.id_estado_pedido !== id_estado_pedido));
                setMensaje('Pedido marcado como entregado.');
            } else {
                setMensaje('Error al actualizar el pedido.');
            }
        } catch (error) {
            setMensaje('Error en la conexión con el servidor.');
        }
    };


    return (
        <div>
            <h2>Pedidos en Espera</h2>
            {mensaje && <p>{mensaje}</p>}
            {pedidos.length > 0 ? (
                <ul>
                    {pedidos.map((pedido) => (
                        <li key={pedido.id_estado_pedido}>
                            {pedido.nombre_cliente} - Ingresado: {new Date(pedido.fecha_ingreso).toLocaleString()}
                            <button onClick={() => marcarComoEntregado(pedido.id_estado_pedido)}>Entregar</button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay pedidos en espera.</p>
            )}
        </div>
    );
};
