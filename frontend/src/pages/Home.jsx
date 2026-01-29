import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

const Home = () => {
  const [products, setProducts] = useState([]);

  const { cart, addToCart, removeFromCart } = useContext(CartContext);

  useEffect(() => {
    API.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container">
      <h3>Groceries delivered in minutes</h3>

      <div className="grid">
        {products.map(p => {
          const item = cart.find(c => c._id === p._id);
          const qty = item ? item.qty : 0;

          return (
            <ProductCard
              key={p._id}
              product={p}
              qty={qty}
              onAdd={addToCart}
              onRemove={removeFromCart}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Home;
