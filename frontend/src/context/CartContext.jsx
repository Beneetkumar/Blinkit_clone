import { createContext, useState, useEffect } from "react";
import API from "../services/api";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  // ✅ Load from localStorage ONLY ONCE (correct way)
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });


  // =========================
  // ADD TO CART
  // =========================
  const addToCart = async (product) => {
    setCart(prev => {
      const exist = prev.find(p => p._id === product._id);

      if (exist) {
        return prev.map(p =>
          p._id === product._id
            ? { ...p, qty: p.qty + 1 }
            : p
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });

    // optional backend sync
    try {
      await API.post("/cart", {
        productId: product._id,
        quantity: 1
      });
    } catch (err) {
      console.log(err);
    }
  };


  // =========================
  // REMOVE FROM CART
  // =========================
  const removeFromCart = async (product) => {
    setCart(prev =>
      prev
        .map(p =>
          p._id === product._id
            ? { ...p, qty: p.qty - 1 }
            : p
        )
        .filter(p => p.qty > 0)
    );

    try {
      await API.delete(`/cart/${product._id}`);
    } catch (err) {
      console.log(err);
    }
  };


  // =========================
  // TOTALS
  // =========================
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );


  // =========================
  // SAVE TO LOCALSTORAGE
  // =========================
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);


  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        cartCount,
        cartTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
