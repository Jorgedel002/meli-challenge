import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck } from 'lucide-react';
import { ProductItem } from '@/shared/types';
import './ProductList.scss';

interface ProductListProps {
  products: ProductItem[];
  loading?: boolean;
}

const ProductList: React.FC<ProductListProps> = ({ products, loading = false }) => {
  const navigate = useNavigate();

  const formatPrice = (price: { currency: string; amount: number; decimals: number }) => {
    const formattedAmount = new Intl.NumberFormat('es-AR').format(price.amount);
    return `$ ${formattedAmount}`;
  };

  const handleProductClick = (productId: string) => {
    // Obtener el parámetro de búsqueda actual de la URL
    const searchParams = new URLSearchParams(window.location.search);
    const searchQuery = searchParams.get('search');
    
    // Navegar con el parámetro de búsqueda si existe
    if (searchQuery) {
      navigate(`/items/${productId}?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate(`/items/${productId}`);
    }
  };

  if (loading) {
    return (
      <div className="product-list">
        <div className="container">
          <div className="product-list__loading">
            <div className="product-list__skeleton">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="product-card product-card--skeleton">
                  <div className="product-card__image-skeleton"></div>
                  <div className="product-card__content">
                    <div className="product-card__price-skeleton"></div>
                    <div className="product-card__title-skeleton"></div>
                    <div className="product-card__location-skeleton"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="product-list">
        <div className="container">
          <div className="product-list__empty">
            <h2>No se encontraron productos</h2>
            <p>Intenta con otros términos de búsqueda</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-list">
      <div className="container">
        <div className="product-list__results">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="product-card"
              data-testid="product-card"
              onClick={() => handleProductClick(product.id)}
            >
              <div className="product-card__image">
                <img
                  src={product.picture}
                  alt={product.title}
                  loading="lazy"
                />
              </div>
              
              <div className="product-card__content">
                <div className="product-card__price-row">
                  <span className="product-card__price">
                    {formatPrice(product.price)}
                  </span>
                  {product.free_shipping && (
                    <div className="product-card__shipping">
                      <Truck size={16} />
                    </div>
                  )}
                </div>
                
                <h3 className="product-card__title">{product.title}</h3>
                
                <div className="product-card__details">
                  <span className="product-card__condition">
                    {product.condition === 'new' ? 'Nuevo' : 'Usado'}
                  </span>
                  <span className="product-card__location">Capital Federal</span>
                </div>
              </div>
              
              {index < products.length - 1 && <div className="product-card__divider" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;