import { useState } from 'react';

export const RealizarPedido = () => {
  const [nombreCliente, setNombreCliente] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevoPedido = {
      nombre_cliente: nombreCliente,
      fecha_ingreso: new Date().toISOString(),
      fecha_salida: null,
      id_estado: 1 // Nuevo pedido (en preparación)
    };

    try {
      const res = await fetch('http://localhost:4000/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoPedido)
      });

      if (res.ok) {
        setMensaje('Pedido creado exitosamente.');
        setNombreCliente('');
      } else {
        setMensaje('Error al crear el pedido.');
      }
    } catch (error) {
      setMensaje('Error en la conexión con el servidor.');
    }
  };

  return (
    <div>
      <h2>Crear Pedido</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Nombre del Cliente:
          <input
            type="text"
            value={nombreCliente}
            onChange={(e) => setNombreCliente(e.target.value)}
            required
          />
        </label>
        <br /><br />
        <button type="submit">Crear Pedido</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}
