import React from "react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { add } = useCart();

  const {
    name,
    imageUrl,
    price,
    discountPrice,
    discountPercent,
    rating,
    reviewCount,
  } = product;

  return (
    <div className="card">
      <img className="card-img" src={imageUrl || "https://via.placeholder.com/300x200?text=Product"} alt={name} />
      <div className="card-body">
        <div className="card-title">{name}</div>
        <div className="price-row">
          <div className="price">₹{(discountPrice ?? price).toLocaleString()}</div>
          {discountPrice && <div className="mrp">₹{price.toLocaleString()}</div>}
          {discountPercent && <div className="off">{discountPercent}% OFF</div>}
        </div>
        <div className="rating">{'★'.repeat(Math.round(rating || 4))} <span style={{ color: "#777", fontWeight: 600 }}>({reviewCount ?? 12})</span></div>
        <button className="btn" onClick={() => add(product.id)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
