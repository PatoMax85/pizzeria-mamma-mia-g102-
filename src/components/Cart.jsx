import { useState } from "react";
import { pizzaCart } from "../pizzas";

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const increase = (id) => {
    setCart(
      cart.map((pizza) =>
        pizza.id === id
          ? { ...pizza, count: pizza.count + 1 }
          : pizza
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart
        .map((pizza) =>
          pizza.id === id
            ? { ...pizza, count: pizza.count - 1 }
            : pizza
        )
        .filter((pizza) => pizza.count > 0)
    );
  };

  const total = cart.reduce(
    (acc, pizza) => acc + pizza.price * pizza.count,
    0
  );

  return (
    <div className="container mt-4">
      <h2>🛒 Carrito</h2>

      {cart.map((pizza) => (
        <div
          key={pizza.id}
          className="d-flex align-items-center justify-content-between border-bottom py-3"
        >
          <div className="d-flex align-items-center">
            <img src={pizza.img} alt={pizza.name} width="80" />
            <h5 className="ms-3">{pizza.name}</h5>
          </div>

          <div>
            <button
              className="btn btn-danger btn-sm me-2"
              onClick={() => decrease(pizza.id)}
            >
              -
            </button>
            <span>{pizza.count}</span>
            <button
              className="btn btn-success btn-sm ms-2"
              onClick={() => increase(pizza.id)}
            >
              +
            </button>
          </div>

          <strong>${(pizza.price * pizza.count).toLocaleString()}</strong>
        </div>
      ))}

      <h4 className="mt-4">Total: ${total.toLocaleString()}</h4>

      <button className="btn btn-dark mt-2">Pagar</button>
    </div>
  );
};

export default Cart;

