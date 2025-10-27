import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '@/shared/components/Header';
import Breadcrumbs from '@/shared/components/Breadcrumbs';
import ProductList from '@/features/product/components/ProductList';
import { SearchResponse } from '@/shared/types';
import './SearchResultsPage.scss';

const SearchResults: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchData, setSearchData] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const query = searchParams.get('search') || '';

  const fetchSearchResults = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/items?q=${encodeURIComponent(searchQuery)}`);
      
      if (!response.ok) {
        throw new Error('Error al buscar productos');
      }

      const data: SearchResponse = await response.json();
      setSearchData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      setSearchData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (newQuery: string) => {
    setSearchParams({ search: newQuery });
  };

  const handleCategoryClick = (category: string) => {
    setSearchParams({ search: category });
  };

  useEffect(() => {
    if (query) {
      fetchSearchResults(query);
    }
  }, [query]);

  const pageTitle = query ? `${query} | Resultados de búsqueda` : 'Resultados de búsqueda';
  const pageDescription = query
    ? `Explora resultados para "${query}" y descubre productos relacionados.`
    : 'Explora resultados de búsqueda y descubre productos.';

  return (
    <div className="search-results">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={`/items${query ? `?search=${encodeURIComponent(query)}` : ''}`} />
      </Helmet>
      <Header onSearch={handleSearch} initialQuery={query} />
      
      {searchData?.categories && searchData.categories.length > 0 && (
        <Breadcrumbs 
          categories={searchData.categories} 
          onCategoryClick={handleCategoryClick}
        />
      )}

      <main className="search-results__main">
        {error ? (
          <div className="container">
            <div className="search-results__error">
              <h2>Error al cargar los resultados</h2>
              <p>{error}</p>
              <button 
                onClick={() => fetchSearchResults(query)}
                className="search-results__retry-button"
              >
                Intentar nuevamente
              </button>
            </div>
          </div>
        ) : (
          <ProductList 
            products={searchData?.items || []} 
            loading={loading}
          />
        )}
      </main>
    </div>
  );
};

export default SearchResults;