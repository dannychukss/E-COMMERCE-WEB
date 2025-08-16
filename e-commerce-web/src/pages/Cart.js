import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, removeItem, updateQty, clearCart } = useContext(CartContext);
  const total = cart.reduce((s, i) => s + i.qty * i.price, 0);

  if (!cart.length) {
    return (
      <section>
        <h1>Your cart is empty</h1>
        <p><Link to="/">Continue shopping</Link></p>
      </section>
    );
  }

  return (
    <section>
      <h1>Your Cart</h1>
      <div className="cart-list">
        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p>${item.price.toFixed(2)}</p>
              <div className="qty-controls">
                <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                <button className="btn-link" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <p>Total: <strong>${total.toFixed(2)}</strong></p>
        <button className="btn" onClick={() => alert('Implement real checkout to process payment')}>Checkout</button>
        <button className="btn btn-outline" onClick={clearCart}>Clear Cart</button>
      </div>
    </section>
  );
}
