import React from 'react';
import { ProductDetail as ProductDetailType } from '@/shared/types';
import ImageGallery from '@/features/product/components/ImageGallery';
import './ProductDetail.scss';

interface ProductDetailProps {
  product: ProductDetailType;
  loading?: boolean;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, loading = false }) => {
  const formatPrice = (price: { currency: string; amount: number; decimals: number }) => {
    const formattedAmount = new Intl.NumberFormat('es-AR').format(price.amount);
    return `$ ${formattedAmount}`;
  };

  if (loading) {
    return (
      <div className="product-detail">
        <div className="container">
          <div className="product-detail__content product-detail__content--skeleton">
            <div className="product-detail__image-skeleton"></div>
            <div className="product-detail__info">
              <div className="product-detail__condition-skeleton"></div>
              <div className="product-detail__title-skeleton"></div>
              <div className="product-detail__price-skeleton"></div>
              <div className="product-detail__button-skeleton"></div>
            </div>
          </div>
          <div className="product-detail__description">
            <div className="product-detail__description-title-skeleton"></div>
            <div className="product-detail__description-text-skeleton"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail">
        <div className="container">
          <div className="product-detail__error">
            <h2>Producto no encontrado</h2>
            <p>El producto que buscas no existe o no está disponible.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="container">
        <div className="product-detail__content">
          <div className="product-detail__image">
            <ImageGallery 
              images={product.pictures || [product.picture]} 
              title={product.title} 
            />
          </div>
          
          <div className="product-detail__info">
            <div className="product-detail__condition">
              {product.condition === 'new' ? 'Nuevo' : 'Usado'} - {product.sold_quantity} vendidos
            </div>
            
            <h1 className="product-detail__title">{product.title}</h1>
            
            <div className="product-detail__price">
              {formatPrice(product.price)}
            </div>
            
            <button className="product-detail__buy-button">
              Comprar
            </button>
          </div>
        </div>
        
        <div className="product-detail__description">
          <h2 className="product-detail__description-title">
            Descripción del producto
          </h2>
          <p className="product-detail__description-text">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;