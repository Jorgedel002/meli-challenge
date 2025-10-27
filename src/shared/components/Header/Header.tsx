import React from 'react';
import { Search } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import './Header.scss';

interface HeaderProps {
  onSearch?: (query: string) => void;
  initialQuery?: string;
}

const Header: React.FC<HeaderProps> = ({ onSearch, initialQuery = '' }) => {
  const navigate = useNavigate();
  const [query, setQuery] = React.useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    if (onSearch) {
      onSearch(trimmed);
    } else {
      navigate(`/items?search=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header__content">
          <div className="header__logo">
            <Link to="/" aria-label="Ir al inicio">
              <img 
                src={'https://http2.mlstatic.com/frontend-assets/ml-web-navigation/ui-navigation/6.6.152/mercadolibre/logo_large_plus@2x.webp'} 
                alt="MercadoLibre" 
                className="header__logo-img"
              />
            </Link>
          </div>
          
          <form className="header__search" onSubmit={handleSubmit} role="search">
            <input
              type="text"
              className="header__search-input"
              placeholder="Nunca dejes de buscar"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              aria-label="Buscar productos"
              data-cy="header-search-input"
            />
            <button type="submit" className="header__search-button" aria-label="Buscar" data-cy="header-search-button">
              <Search size={18} />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
};

export default Header;