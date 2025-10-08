import { useState } from 'react';
import { pizzas } from '../data/pizzas';
import PizzaCardItem from '../components/PizzaCardItem';
import '../assets/style/PizzaCard.css';


//Este componente se encarga de mostrar todas las tarjetas usando el array de pizzas y el componente PizzaCardItem.
//useState: para manejar el total de compra.
//pizzas: tu array de objetos con nombre, precio, imagen, id.
//PizzaCardItem: componente que representa una sola pizza.
//PizzaCard.css: estilos visuales para el layout y tarjetas.

function PizzaCard() {
  const [total, setTotal] = useState(0);
  //Guarda el total acumulado de la compra.
//Se actualiza cada vez que el usuario agrega una pizza.

  const handleAgregar = (pizza, cantidad) => {
    const subtotal = pizza.precio * Number(cantidad); //Calcula el subtotal (precio × cantidad).
    setTotal(prev => prev + subtotal); //Suma ese subtotal al total actual.
    alert(`Agregaste ${cantidad} ${pizza.nombre} al carrito`); //Muestra un alert como confirmación.
  };

  return (
    <>
      <div className="pizza-contenedor">
        {pizzas.map(pizza => ( //Recorre el array pizzas con .map()
          <PizzaCardItem //Genera una tarjeta por cada pizza
            key={pizza.id}
            pizza={pizza}
            onAgregar={handleAgregar} //Le pasa la pizza y la función handleAgregar como props
          />
        ))}
      </div>

      <div className="total-compra">
        <h2>Total de compra: ${total}</h2>
      </div>
    </>
  );
}

export default PizzaCard;
