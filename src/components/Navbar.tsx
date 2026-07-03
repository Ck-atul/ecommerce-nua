import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import styles from './Navbar.module.scss';

export const Navbar: React.FC = () => {
  const { cartCount, setIsDrawerOpen } = useCart();

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          Nua Store
        </Link>
        <button
          className={styles.cartButton}
          onClick={() => setIsDrawerOpen(true)}
          aria-label="Open cart"
        >
          <ShoppingCart size={24} />
          {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
};
