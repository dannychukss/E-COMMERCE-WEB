import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="card">
      <img src={product.image} alt={product.name} className="card-img" />
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-price">${product.price.toFixed(2)}</p>
        <div className="card-actions">
          <Link to={`/product/${product.id}`} className="btn btn-outline">View</Link>
          <button className="btn" onClick={() => onAdd(product)}>Add</button>
        </div>
      </div>
    </article>
  );
}
