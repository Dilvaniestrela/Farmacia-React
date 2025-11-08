import React from 'react';
import './Cardcategoria.css';

interface CategoryCardProps {
  title: string;
  description: string;
  imageUrl: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, description, imageUrl }) => {
  return (
    <div className="category-card">
      <img src={imageUrl} alt={title} className="category-image" />
      <h3>{title}</h3>
      <p>{description}</p>
      <button>Ver produtos</button>
    </div>
  );
};

export default CategoryCard;
