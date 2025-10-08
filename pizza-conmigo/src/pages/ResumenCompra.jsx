import { useEffect, useState } from 'react';
import '../assets/style/ResumenCompra.css';

function ResumenCompra() {
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    const guardado = JSON.parse(localStorage.getItem('carrito')) || [];
    setCarrito(guardado);
  }, []);

  const totalFinal = carrito.reduce((acc, pizza) => acc + pizza.precio, 0);

  const vaciarCarrito = () => {
    localStorage.removeItem('carrito');
    setCarrito([]);
    alert('Carrito vaciado');
  };

  const confirmarPedido = () => {
    alert('¡Pedido confirmado! Gracias por tu compra 🍕');
    localStorage.removeItem('carrito');
    setCarrito([]);
  };

  return (
    <div className="pizza-contenedor">
      <div className="tarjeta-pizza">
        <h2>Resumen de compra 🧾</h2>

        {carrito.length === 0 ? (
          <p>No hay pizzas en el carrito</p>
        ) : (
          <>
            <ul>
              {carrito.map((pizza, index) => (
                <li key={index} style={{ marginBottom: '15px' }}>
                  <strong>{pizza.nombre}</strong> - ${pizza.precio}<br />
                  <span>Masa:</span> {pizza.masa}<br />
                  <span>Salsa:</span> {pizza.salsa}<br />
                  <span>Toppings:</span> {pizza.toppings.join(', ')}
                </li>
              ))}
            </ul>

            <p className="precio">Total final: ${totalFinal}</p>

            <button className="btn-agregar" onClick={confirmarPedido}>
              Confirmar pedido
            </button>
            <button
              className="btn-agregar"
              style={{ backgroundColor: '#999', marginTop: '10px' }}
              onClick={vaciarCarrito}
            >
              Vaciar carrito
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default ResumenCompra;
