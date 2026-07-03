import React from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import styles from './CartDrawer.module.scss';

export const CartDrawer: React.FC = () => {
  const { cart, isDrawerOpen, setIsDrawerOpen, updateQuantity, removeFromCart, cartTotal } =
    useCart();

  if (!isDrawerOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={() => setIsDrawerOpen(false)} />
      <div className={styles.drawer}>
        <div className={styles.header}>
          <h2>Your Cart</h2>
          <button onClick={() => setIsDrawerOpen(false)} aria-label="Close cart">
            <X size={24} />
          </button>
        </div>

        <div className={styles.content}>
          {cart.length === 0 ? (
            <p className={styles.empty}>Your cart is empty.</p>
          ) : (
            <ul className={styles.itemList}>
              {cart.map((item) => (
                <li key={item.id} className={styles.item}>
                  <img src={item.image} alt={item.name} className={styles.thumbnail} />
                  <div className={styles.details}>
                    <h3 className={styles.name}>{item.name}</h3>
                    <p className={styles.variant}>
                      {item.color} / {item.size}
                    </p>
                    <p className={styles.price}>${item.price.toFixed(2)}</p>
                    <div className={styles.actions}>
                      <div className={styles.quantity}>
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={16} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        className={styles.remove}
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.summary}>
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className={styles.summaryTotal}>
              <span>Grand Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button className={styles.checkoutBtn}>Checkout</button>
          </div>
        )}
      </div>
    </>
  );
};
