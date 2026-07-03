import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ProductDetailPage } from '../src/pages/ProductDetailPage';
import { BrowserRouter } from 'react-router-dom';

// Mock the API
vi.mock('../src/data/api', () => ({
  fetchProductById: vi.fn().mockResolvedValue({
    id: 1,
    title: 'Test Product',
    price: 109.95,
    description: 'Test description',
    category: 'Test Category',
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    rating: { rate: 3.9, count: 120 }
  })
}));

// Mock the cart hook
const mockAddToCart = vi.fn();
vi.mock('../src/hooks/useCart', () => ({
  useCart: () => ({
    addToCart: mockAddToCart,
  })
}));

// Mock getVariantStock logic (we know from the component: 
// id + color.charCodeAt(0) + size.charCodeAt(0)
// id=1. 
// Black (66) + S (83) = 150 % 5 === 0 -> Sold Out (0)
// Black (66) + M (77) = 144 % 4 === 0 -> Low Stock (2)
// Black (66) + L (76) = 143 -> Available (10)

describe('ProductDetailPage Variant Selector', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderComponent = () => {
    return render(
      <BrowserRouter>
        <ProductDetailPage />
      </BrowserRouter>
    );
  };

  it('shows sold-out state on size button and disables Add to Cart CTA', async () => {
    renderComponent();
    
    // Wait for the product to load
    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeDefined();
    });

    // Select color Black and size S (which yields 0 stock)
    const sizeSButton = screen.getByText('S');
    fireEvent.click(sizeSButton);

    const colorBlackButton = screen.getByLabelText('Select color Black');
    fireEvent.click(colorBlackButton);
    
    // The size button should have the disabled class (which is how we indicate it visually)
    expect(sizeSButton.className).toContain('disabled');
    
    // The stock status should show Sold Out
    expect(screen.getByText('Sold Out')).toBeDefined();
    
    // Add to cart should be disabled and say Sold Out
    const addToCartBtn = screen.getByRole('button', { name: /Sold Out/i });
    expect((addToCartBtn as HTMLButtonElement).disabled).toBe(true);
  });

  it('caps the quantity based on available stock', async () => {
    renderComponent();
    
    // Wait for the product to load
    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeDefined();
    });

    // Select size M (yields 2 stock)
    const sizeMButton = screen.getByText('M');
    fireEvent.click(sizeMButton);

    // Initial quantity is 1
    expect(screen.getByText('1')).toBeDefined();

    // Find the Plus button for quantity
    // The quantity picker has Minus (index 0) and Plus (index 1) buttons
    const buttons = screen.getAllByRole('button');
    const plusButton = buttons.find(b => b.innerHTML.includes('lucide-plus'));

    if (plusButton) {
      // Click Plus to go to 2
      fireEvent.click(plusButton);
      expect(screen.getByText('2')).toBeDefined();

      // Because stock is 2, the plus button should now be disabled
      expect((plusButton as HTMLButtonElement).disabled).toBe(true);
      
      // Clicking it again should not increase quantity
      fireEvent.click(plusButton);
      expect(screen.queryByText('3')).toBeNull();
    }
  });
});
