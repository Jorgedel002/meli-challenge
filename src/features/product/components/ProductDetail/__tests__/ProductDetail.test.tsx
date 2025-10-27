import React from 'react';
import { render, screen } from '../../../../../test-utils';
import ProductDetail from '../ProductDetail';
import { ProductDetail as ProductDetailType } from '@/shared/types';

jest.mock('@/features/product/components/ImageGallery', () => {
  return function MockImageGallery({ images, title }: { images: string[], title: string }) {
    return (
      <div data-testid="image-gallery">
        <img src={images[0]} alt={title} />
      </div>
    );
  };
});

const mockProduct: ProductDetailType = {
  id: '1',
  title: 'iPhone 13 Pro Max 256GB',
  price: {
    currency: 'ARS',
    amount: 180000,
    decimals: 2
  },
  picture: 'https://example.com/iphone-main.jpg',
  pictures: [
    'https://example.com/iphone-1.jpg',
    'https://example.com/iphone-2.jpg',
    'https://example.com/iphone-3.jpg'
  ],
  condition: 'new',
  free_shipping: true,
  sold_quantity: 150,
  description: 'iPhone 13 Pro Max con pantalla Super Retina XDR de 6.7 pulgadas, sistema de cámaras Pro con teleobjetivo, gran angular y ultra gran angular, chip A15 Bionic y batería que dura todo el día.'
};

describe('ProductDetail Component', () => {
  // Test de renderizado con producto
  test('renders product information correctly', () => {
    render(<ProductDetail product={mockProduct} />);
    
    // Verificar título
    expect(screen.getByText('iPhone 13 Pro Max 256GB')).toBeInTheDocument();
    
    // Verificar precio formateado
    expect(screen.getByText('$ 180.000')).toBeInTheDocument();
    
    // Verificar condición y cantidad vendida
    expect(screen.getByText('Nuevo - 150 vendidos')).toBeInTheDocument();
    
    // Verificar descripción
    expect(screen.getByText('Descripción del producto')).toBeInTheDocument();
    expect(screen.getByText(/iPhone 13 Pro Max con pantalla Super Retina XDR/)).toBeInTheDocument();
    
    // Verificar botón de compra
    expect(screen.getByText('Comprar')).toBeInTheDocument();
  });
  
  // Test de skeleton loader
  test('shows skeleton loader when loading', () => {
    render(<ProductDetail product={mockProduct} loading={true} />);
    
    // Verificar elementos del skeleton
    expect(document.querySelector('.product-detail__image-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.product-detail__condition-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.product-detail__title-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.product-detail__price-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.product-detail__button-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.product-detail__description-title-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.product-detail__description-text-skeleton')).toBeInTheDocument();
  });
  
  // Test de estado de error (producto no encontrado)
  test('shows error state when product is null', () => {
    render(<ProductDetail product={null as any} />);
    
    // Verificar mensaje de error
    expect(screen.getByText('Producto no encontrado')).toBeInTheDocument();
    expect(screen.getByText('El producto que buscas no existe o no está disponible.')).toBeInTheDocument();
  });
  
  // Test de producto usado
  test('displays "Usado" for used products', () => {
    const usedProduct = {
      ...mockProduct,
      condition: 'used' as const,
      sold_quantity: 25
    };
    
    render(<ProductDetail product={usedProduct} />);
    
    // Verificar que muestra "Usado"
    expect(screen.getByText('Usado - 25 vendidos')).toBeInTheDocument();
  });
  
  // Test de ImageGallery con múltiples imágenes
  test('passes correct props to ImageGallery component', () => {
    render(<ProductDetail product={mockProduct} />);
    
    // Verificar que ImageGallery se renderiza
    expect(screen.getByTestId('image-gallery')).toBeInTheDocument();
    
    // Verificar que se pasa la primera imagen
    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('src', 'https://example.com/iphone-1.jpg');
    expect(image).toHaveAttribute('alt', 'iPhone 13 Pro Max 256GB');
  });
  
  // Test de producto sin imágenes múltiples (solo picture)
  test('handles product with single picture correctly', () => {
    const productWithSinglePicture = {
      ...mockProduct,
      pictures: undefined
    };
    
    render(<ProductDetail product={productWithSinglePicture} />);
    
    // Verificar que ImageGallery se renderiza con la imagen principal
    expect(screen.getByTestId('image-gallery')).toBeInTheDocument();
    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('src', 'https://example.com/iphone-main.jpg');
  });
  
  // Test de formateo de precios grandes
  test('formats large prices correctly', () => {
    const expensiveProduct = {
      ...mockProduct,
      price: {
        currency: 'ARS',
        amount: 1500000,
        decimals: 2
      }
    };
    
    render(<ProductDetail product={expensiveProduct} />);
    
    // Verificar que el precio se formatea con separadores de miles
    expect(screen.getByText('$ 1.500.000')).toBeInTheDocument();
  });
  
  // Test de estructura del componente
  test('has correct CSS classes and structure', () => {
    const { container } = render(<ProductDetail product={mockProduct} />);
    
    // Verificar clases principales
    expect(container.querySelector('.product-detail')).toBeInTheDocument();
    expect(container.querySelector('.product-detail__content')).toBeInTheDocument();
    expect(container.querySelector('.product-detail__info')).toBeInTheDocument();
    expect(container.querySelector('.product-detail__description')).toBeInTheDocument();
    
    // Verificar botón de compra
    const buyButton = container.querySelector('.product-detail__buy-button');
    expect(buyButton).toBeInTheDocument();
    expect(buyButton).toHaveTextContent('Comprar');
  });
});