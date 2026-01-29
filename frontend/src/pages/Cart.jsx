import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/main.css";

const Cart = () => {
  const { cart, addToCart, removeFromCart, cartTotal } =
    useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="container">
        <h2>Your Cart is Empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Your Cart</h2>

      {cart.map(item => (
        <div key={item._id} className="cart-item">
          {/* Image */}
          <img
            src={item.image}
            alt={item.name}
            className="cart-img"
          />

          {/* Name */}
          <div className="cart-info">
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
          </div>

          {/* Quantity controls */}
          <div className="qty-controls">
            <button onClick={() => removeFromCart(item)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => addToCart(item)}>+</button>
          </div>

          {/* Subtotal */}
          <p className="subtotal">
            ₹{item.price * item.qty}
          </p>
        </div>
      ))}

      {/* Total */}
      <div className="cart-total">
        <h3>Total: ₹{cartTotal}</h3>
        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
