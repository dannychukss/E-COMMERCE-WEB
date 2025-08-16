import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">SpeakerStore</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/cart" className="cart-link">Cart {count > 0 && <span className="cart-count">{count}</span>}</Link>
        </nav>
      </div>
    </header>
  );
}
