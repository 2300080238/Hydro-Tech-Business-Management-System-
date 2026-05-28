import React from 'react';
import { Link } from 'react-router-dom';
import { StarIcon, ShoppingCartIcon } from '@heroicons/react/24/solid';

import { useStore } from '../store/store';

const ProductCard = ({ product }) => {
  const addToCart = useStore(state => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/300x200?text=Product+Image';
  };

  return (
    <div className="card">
      <div className="relative mb-4">
        <img
          src={product.images?.[0]?.url || 'https://via.placeholder.com/300x200?text=Product+Image'}
          alt={product.name}
          className="w-full h-48 object-cover rounded-lg"
          onError={handleImageError}
        />
        {product.isFeatured && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            Featured
          </div>
        )}
      </div>

      <Link to={`/products/${product._id}`}>
        <h3 className="font-bold text-lg hover:text-green-600 transition mb-2">{product.name}</h3>
      </Link>

      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <StarIcon
              key={i}
              className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
            />
          ))}
        </div>
        <span className="text-xs text-gray-600">({product.reviewCount})</span>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-2xl font-bold text-green-600">₹{product.price}</p>
          {product.originalPrice > product.price && (
            <p className="text-sm line-through text-gray-500">₹{product.originalPrice}</p>
          )}
        </div>
        <button onClick={handleAddToCart} className="btn-primary p-2">
          <ShoppingCartIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
