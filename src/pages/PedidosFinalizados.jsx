import { useEffect, useState } from 'react';

export const PedidosFinalizados = () => {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/pedidos') // Tu API Express
      .then(res => res.json())
      .then(data => {
        const entregados = data.filter(p => p.id_estado === 2); // id_estado 2 = entregado
        console.log(entregados)
        setPedidos(entregados);
      })
      .catch(err => console.error('Error al cargar pedidos:', err));
  }, []);

  return (
    <div>
      <h2>Pedidos Entregados</h2>
      {pedidos.length === 0 ? (
        <p>No hay pedidos entregados.</p>
      ) : (
        <ul>
          {pedidos.map(p => (
            <li key={p.id_estado_pedido}>
              <strong>{p.nombre_cliente}</strong> - Ingresó: {new Date(p.fecha_ingreso).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
