import React, { useState, useEffect } from 'react';
import { getCategories } from '../services/api';

const categoryMap = {
  "electronics": "Eletrônicos",
  "jewelery": "Jóias",
  "men's clothing": "Roupas Masculinas",
  "women's clothing": "Roupas Femininas"
};

const Sidebar = ({ selectedCategory, onCategoryChange }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Erro ao carregar categorias:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const translateCategory = (category) => {
    return categoryMap[category] || category;
  };

  return (
    <div className="sidebar">
      <h3>Categorias</h3>
      <ul className="category-list">
        <li>
          <button 
            className={selectedCategory === null ? 'category-active' : ''}
            onClick={() => onCategoryChange(null)}
          >
            Todos os Produtos
          </button>
        </li>
        {!loading && categories.map(category => (
          <li key={category}>
            <button 
              className={selectedCategory === category ? 'category-active' : ''}
              onClick={() => onCategoryChange(category)}
            >
              {translateCategory(category)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;