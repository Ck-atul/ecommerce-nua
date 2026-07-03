import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/api';
import { useCart } from '../hooks/useCart';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    // Quick add to cart with default variant (M / Black)
    addToCart({
      id: `${product.id}-Black-M`,
      productId: product.id,
      name: product.title,
      price: product.price,
      image: product.image,
      color: 'Black',
      size: 'M',
      quantity: 1,
    });
  };

  return (
    <div className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageContainer}>
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className={styles.content}>
        <h3 className={styles.title} title={product.title}>
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <button className={styles.addToCart} onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};
