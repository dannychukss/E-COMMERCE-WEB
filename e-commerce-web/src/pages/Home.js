import React, { useContext } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { CartContext } from '../context/CartContext';

export default function Home() {
  const { addItem } = useContext(CartContext);

  return (
    <section>
      <h1>Our Speakers</h1>
      <div className="products-grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} onAdd={addItem} />
        ))}
      </div>
    </section>
  );
}
