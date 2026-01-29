import "../styles/main.css";

const ProductCard = ({ product, onAdd, onRemove, qty }) => {
  return (
    <div className="card">
      <img
        src={product.image || "https://via.placeholder.com/150"}
        alt={product.name}
        className="product-img"
      />

      <h4>{product.name}</h4>
      <p>₹{product.price}</p>

      {qty > 0 ? (
        <div className="qty-controls">
          <button onClick={() => onRemove(product)}>-</button>
          <span>{qty}</span>
          <button onClick={() => onAdd(product)}>+</button>
        </div>
      ) : (
        <button className="add-btn" onClick={() => onAdd(product)}>
          Add
        </button>
      )}
    </div>
  );
};

export default ProductCard;
