import React from 'react';
import { ChevronRight } from 'lucide-react';
import './Breadcrumbs.scss';

interface BreadcrumbsProps {
  categories: string[];
  onCategoryClick?: (category: string) => void;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ categories, onCategoryClick }) => {
  if (!categories || categories.length === 0) {
    return null;
  }

  const handleCategoryClick = (category: string) => {
    if (onCategoryClick) {
      onCategoryClick(category);
    }
  };

  return (
    <nav className="breadcrumbs">
      <div className="container">
        <ol className="breadcrumbs__list">
          {categories.map((category, index) => (
            <li key={index} className="breadcrumbs__item">
              {index > 0 && (
                <ChevronRight size={12} className="breadcrumbs__separator" />
              )}
              <button
                className="breadcrumbs__link"
                onClick={() => handleCategoryClick(category)}
                type="button"
              >
                {category}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumbs;