import React from 'react';
import './ProductDisplay.css';

const ProductDisplay = ({ products }) => {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <div className="product-display">
      {products.map((product, index) => (
        <div key={index} className="product-card">
          <div className="product-image">
            <img src={product.imageUrl} alt={product.name} />
          </div>
          <div className="product-info">
            <h3>{product.name}</h3>
            <p className="product-category">{product.gender}'s {product.category}</p>
            <p className="product-description">{product.description}</p>
            <p className="product-price">${product.price.toFixed(2)}</p>
            <button className="view-product-btn">View Details</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductDisplay;
