import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '@/shared/components/Header';
import Breadcrumbs from '@/shared/components/Breadcrumbs';
import ProductDetail from '@/features/product/components/ProductDetail';
import { DetailResponse } from '@/shared/types';
import './ProductDetailPage.scss';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const [productData, setProductData] = useState<DetailResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const query = searchParams.get('search') || '';

  const fetchProductDetail = async (productId: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/items/${productId}`);
      
      if (!response.ok) {
        throw new Error('Producto no encontrado');
      }

      const data: DetailResponse = await response.json();
      setProductData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      setProductData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (newQuery: string) => {
    window.location.href = `/items?search=${encodeURIComponent(newQuery)}`;
  };

  const handleCategoryClick = (category: string) => {
    window.location.href = `/items?search=${encodeURIComponent(category)}`;
  };

  useEffect(() => {
    if (id) {
      fetchProductDetail(id);
    }
  }, [id]);

  const productTitle = productData?.item?.title || 'Detalle de producto';
  const pageTitle = `${productTitle} | MercadoLibre`;
  const pageDescription = productData?.item
    ? `Compra ${productData.item.title} al mejor precio. Estado: ${productData.item.condition === 'new' ? 'Nuevo' : 'Usado'}.`
    : 'Consulta el detalle del producto y su información relevante.';

  return (
    <div className="product-detail-page">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={`/items/${id || ''}${query ? `?search=${encodeURIComponent(query)}` : ''}`} />
      </Helmet>
      <Header onSearch={handleSearch} initialQuery={query} />
      
      {productData?.categories && productData.categories.length > 0 && (
        <Breadcrumbs 
          categories={productData.categories} 
          onCategoryClick={handleCategoryClick}
        />
      )}

      <main className="product-detail-page__main">
        {error ? (
          <div className="container">
            <div className="product-detail-page__error">
              <h2>Error al cargar el producto</h2>
              <p>{error}</p>
              <button 
                onClick={() => id && fetchProductDetail(id)}
                className="product-detail-page__retry-button"
              >
                Intentar nuevamente
              </button>
            </div>
          </div>
        ) : (
          <ProductDetail 
            product={productData?.item || null} 
            loading={loading}
          />
        )}
      </main>
    </div>
  );
};

export default ProductDetailPage;