import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../data/api';
import type { Product } from '../data/api';
import { useCart } from '../hooks/useCart';
import { Minus, Plus } from 'lucide-react';
import styles from './ProductDetailPage.module.scss';

const COLORS = ['Black', 'White', 'Blue'];
const SIZES = ['S', 'M', 'L'];

// Mock stock logic based on product ID, color, and size
const getVariantStock = (productId: number, color: string, size: string) => {
  const hash = productId + color.charCodeAt(0) + size.charCodeAt(0);
  if (hash % 5 === 0) return 0; // Sold out
  if (hash % 4 === 0) return 2; // Low stock
  return 10; // Available
};

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Variant state
  const selectedColor = searchParams.get('color') || COLORS[0];
  const selectedSize = searchParams.get('size') || SIZES[1];
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  // Images state (Mocking thumbnails by repeating main image with some filters)
  const [mainImageIndex, setMainImageIndex] = useState(0);

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Failed to load product details.');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const updateVariant = (key: 'color' | 'size', value: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set(key, value);
    setSearchParams(newParams, { replace: true });
    setQuantity(1); // Reset quantity when variant changes
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={`${styles.skeleton} ${styles.skeletonImage}`} />
          <div className={styles.productInfo}>
            <div className={`${styles.skeleton} ${styles.skeletonTitle}`} />
            <div className={`${styles.skeleton} ${styles.skeletonBrand}`} />
            <div className={`${styles.skeleton} ${styles.skeletonPrice}`} />
            <div className={`${styles.skeleton} ${styles.skeletonDesc}`} />
            <div className={`${styles.skeleton} ${styles.skeletonDesc}`} style={{ width: '80%' }} />
            <div className={`${styles.skeleton} ${styles.skeletonDesc}`} style={{ width: '60%', marginBottom: '2rem' }} />
            <div className={`${styles.skeleton} ${styles.skeletonSelector}`} />
            <div className={`${styles.skeleton} ${styles.skeletonSelector}`} />
            <div className={`${styles.skeleton} ${styles.skeletonButton}`} />
          </div>
        </div>
      </div>
    );
  }
  
  if (error || !product) {
    return (
      <div className={styles.errorContainer}>
        <h2>Oops! Something went wrong.</h2>
        <p>{error || 'Product not found'}</p>
        <button className={styles.retryButton} onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  const stock = getVariantStock(product.id, selectedColor, selectedSize);
  const isSoldOut = stock === 0;
  const isLowStock = stock > 0 && stock <= 3;

  const images = [product.image, product.image, product.image]; // Mock thumbnails

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    setAddError(null);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Simulate random failure (20% chance)
    if (Math.random() < 0.2) {
      setAddError('Network error, please try again.');
      setIsAddingToCart(false);
      return;
    }
    
    addToCart({
      id: `${product.id}-${selectedColor}-${selectedSize}`,
      productId: product.id,
      name: product.title,
      price: product.price,
      image: product.image,
      color: selectedColor,
      size: selectedSize,
      quantity,
    });
    setIsAddingToCart(false);
  };

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      
      <div className={styles.layout}>
        {/* Left Column - Images */}
        <div className={styles.imageGallery}>
          <div className={styles.mainImage}>
            <img src={images[mainImageIndex]} alt={product.title} />
          </div>
          <div className={styles.thumbnails}>
            {images.map((img, index) => (
              <button
                key={index}
                className={`${styles.thumbnailBtn} ${index === mainImageIndex ? styles.active : ''}`}
                onClick={() => setMainImageIndex(index)}
              >
                <img src={img} alt={`Thumbnail ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column - Product Info */}
        <div className={styles.productInfo}>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.brand}>Brand: {product.category}</p>
          
          <div className={styles.priceContainer}>
            <span className={styles.price}>${product.price.toFixed(2)}</span>
            {/* Mock original price for sale items */}
            {product.id % 2 === 0 && (
              <span className={styles.originalPrice}>${(product.price * 1.2).toFixed(2)}</span>
            )}
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.variantSelector}>
            <h3>Color</h3>
            <div className={styles.colorOptions}>
              {COLORS.map((color) => (
                <button
                  key={color}
                  className={`${styles.colorBtn} ${selectedColor === color ? styles.active : ''}`}
                  onClick={() => updateVariant('color', color)}
                  aria-label={`Select color ${color}`}
                >
                  <span className={styles.colorSwatch} style={{ backgroundColor: color.toLowerCase() }} />
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.variantSelector}>
            <h3>Size</h3>
            <div className={styles.sizeOptions}>
              {SIZES.map((size) => {
                const sizeStock = getVariantStock(product.id, selectedColor, size);
                return (
                  <button
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.active : ''} ${
                      sizeStock === 0 ? styles.disabled : ''
                    }`}
                    onClick={() => updateVariant('size', size)}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.stockStatus}>
            {isSoldOut ? (
              <span className={styles.outOfStock}>Sold Out</span>
            ) : isLowStock ? (
              <span className={styles.lowStock}>Only {stock} left in stock!</span>
            ) : (
              <span className={styles.inStock}>In Stock</span>
            )}
          </div>

          <div className={styles.actions}>
            <div className={styles.quantityPicker}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={isSoldOut || quantity <= 1}
              >
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                disabled={isSoldOut || quantity >= stock}
              >
                <Plus size={16} />
              </button>
            </div>
            
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button
                className={styles.addToCart}
                disabled={isSoldOut || isAddingToCart}
                onClick={handleAddToCart}
              >
                {isSoldOut ? 'Sold Out' : isAddingToCart ? 'Adding...' : 'Add to Cart'}
              </button>
              {addError && <span style={{ color: '#d9534f', fontSize: '0.85rem' }}>{addError}</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
