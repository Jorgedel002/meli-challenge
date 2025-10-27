import React from 'react';
import { render, screen, fireEvent } from '../../../../../test-utils';
import ProductList from '../ProductList';
import { ProductItem } from '@/shared/types';

// Mock de datos de productos para testing
const mockProducts: ProductItem[] = [
  {
    id: '1',
    title: 'iPhone 13 Pro Max',
    price: {
      currency: 'ARS',
      amount: 150000,
      decimals: 2
    },
    picture: 'https://example.com/iphone.jpg',
    condition: 'new',
    free_shipping: true
  },
  {
    id: '2',
    title: 'MacBook Pro 13"',
    price: {
      currency: 'ARS',
      amount: 250000,
      decimals: 2
    },
    picture: 'https://example.com/macbook.jpg',
    condition: 'used',
    free_shipping: false
  }
];

describe('ProductList Component', () => {
  // Test de renderizado con productos
  test('renders products correctly', () => {
    render(<ProductList products={mockProducts} />);
    
    // Verificar que los productos se renderizan
    expect(screen.getByText('iPhone 13 Pro Max')).toBeInTheDocument();
    expect(screen.getByText('MacBook Pro 13"')).toBeInTheDocument();
    
    // Verificar precios formateados
    expect(screen.getByText('$ 150.000')).toBeInTheDocument();
    expect(screen.getByText('$ 250.000')).toBeInTheDocument();
    
    // Verificar condiciones
    expect(screen.getByText('Nuevo')).toBeInTheDocument();
    expect(screen.getByText('Usado')).toBeInTheDocument();
  });
  
  // Test de skeleton loader
  test('shows skeleton loader when loading', () => {
    render(<ProductList products={[]} loading={true} />);
    
    // Verificar que se muestran 6 elementos skeleton
    const skeletonCards = document.querySelectorAll('.product-card--skeleton');
    expect(skeletonCards).toHaveLength(6);
    
    // Verificar elementos del skeleton
    expect(document.querySelector('.product-card__image-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.product-card__price-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.product-card__title-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.product-card__location-skeleton')).toBeInTheDocument();
  });
  
  // Test de estado vacío
  test('shows empty state when no products', () => {
    render(<ProductList products={[]} />);
    
    // Verificar mensaje de estado vacío
    expect(screen.getByText('No se encontraron productos')).toBeInTheDocument();
    expect(screen.getByText('Intenta con otros términos de búsqueda')).toBeInTheDocument();
  });
  
  // Test de navegación al hacer clic en producto
  test('navigates to product detail when product is clicked', () => {
    render(<ProductList products={mockProducts} />);
    
    // Hacer clic en el primer producto
    const firstProduct = screen.getByText('iPhone 13 Pro Max');
    fireEvent.click(firstProduct);
    
    // Verificar que la navegación ocurrió (indirectamente)
    expect(window.location.pathname).toBe('/items/1');
  });
  
  // Test de icono de envío gratis
  test('shows free shipping icon when product has free shipping', () => {
    render(<ProductList products={mockProducts} />);
    
    // Verificar que el icono de envío gratis aparece solo para el primer producto
    const shippingIcons = document.querySelectorAll('.product-card__shipping');
    expect(shippingIcons).toHaveLength(1);
  });
  
  // Test de imágenes de productos
  test('renders product images with correct attributes', () => {
    render(<ProductList products={mockProducts} />);
    
    // Verificar que las imágenes se renderizan correctamente
    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(2);
    
    // Verificar atributos de la primera imagen
    expect(images[0]).toHaveAttribute('src', 'https://example.com/iphone.jpg');
    expect(images[0]).toHaveAttribute('alt', 'iPhone 13 Pro Max');
    expect(images[0]).toHaveAttribute('loading', 'lazy');
    
    // Verificar atributos de la segunda imagen
    expect(images[1]).toHaveAttribute('src', 'https://example.com/macbook.jpg');
    expect(images[1]).toHaveAttribute('alt', 'MacBook Pro 13"');
  });
  
  // Test de formateo de precios
  test('formats prices correctly', () => {
    const productWithLargePrice: ProductItem = {
      id: '3',
      title: 'Producto Caro',
      price: {
        currency: 'ARS',
        amount: 1234567,
        decimals: 2
      },
      picture: 'https://example.com/expensive.jpg',
      condition: 'new',
      free_shipping: false
    };
    
    render(<ProductList products={[productWithLargePrice]} />);
    
    // Verificar que el precio se formatea con separadores de miles
    expect(screen.getByText('$ 1.234.567')).toBeInTheDocument();
  });
  
  // Test de dividers entre productos
  test('shows dividers between products except for the last one', () => {
    render(<ProductList products={mockProducts} />);
    
    // Verificar que hay un divider menos que productos
    const dividers = document.querySelectorAll('.product-card__divider');
    expect(dividers).toHaveLength(mockProducts.length - 1);
  });
});