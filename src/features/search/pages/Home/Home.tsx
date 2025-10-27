import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '@/shared/components/Header';
import './Home.scss';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleSearch = (query: string) => {
    navigate(`/items?search=${encodeURIComponent(query)}`);
  };

  return (
    <div className="home">
      <Helmet>
        <title>Inicio | MercadoLibre Challenge</title>
        <meta name="description" content="Busca productos y encuentra las mejores ofertas en MercadoLibre." />
        <link rel="canonical" href="/" />
      </Helmet>
      <Header onSearch={handleSearch} />
      <main className="home__main">
        <div className="container">
          <div className="home__content">
            <h1 className="home__title">
              Encuentra todo lo que necesitas en MercadoLibre
            </h1>
            <p className="home__subtitle">
              Millones de productos te esperan
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;