import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { StarIcon } from '@heroicons/react/24/solid';
import { toast } from 'react-toastify';
import { useStore } from '../store/store';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const addToCart = useStore(state => state.addToCart);

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data.product);
    } catch (error) {
      toast.error('Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`/api/reviews/product/${id}`);
      setReviews(response.data.reviews);
    } catch (error) {
      console.error('Failed to load reviews');
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`);
  };

  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/500x500?text=Product+Image';
  };

  if (loading) return <div className="text-center py-16"><p>Loading...</p></div>;
  if (!product) return <div className="text-center py-16"><p>Product not found</p></div>;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Product Images */}
        <div>
          <div className="card mb-4">
            <img
              src={product.images?.[0]?.url || 'https://via.placeholder.com/500x500?text=Product+Image'}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
              onError={handleImageError}
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img.url}
                  alt={`View ${i + 1}`}
                  className="w-full h-24 object-cover rounded cursor-pointer hover:opacity-75"
                  onError={handleImageError}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIcon
                  key={i}
                  className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="text-gray-600">({product.reviewCount} reviews)</span>
          </div>

          <div className="mb-6 pb-6 border-b">
            <p className="text-5xl font-bold text-green-600 mb-2">₹{product.price}</p>
            {product.originalPrice > product.price && (
              <p className="text-xl line-through text-gray-500">₹{product.originalPrice}</p>
            )}
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          <div className="mb-6 pb-6 border-b">
            <h3 className="font-bold text-lg mb-3">Specifications</h3>
            <ul className="space-y-2 text-gray-700">
              {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                value && (
                  <li key={key}>
                    <span className="font-semibold">{key.charAt(0).toUpperCase() + key.slice(1)}:</span> {value}
                  </li>
                )
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <p className="text-sm">SKU: {product.sku}</p>
            <p className={`text-lg font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
            </p>
          </div>

          <div className="flex gap-4">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.min(parseInt(e.target.value) || 1, product.stock))}
              className="input-field w-20 text-center"
            />
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-primary flex-1 text-lg py-3"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        {reviews.length > 0 ? (
          <div className="grid gap-4">
            {reviews.map(review => (
              <div key={review._id} className="card">
                <div className="flex justify-between mb-2">
                  <h4 className="font-bold">{review.userId?.firstName} {review.userId?.lastName}</h4>
                  <div className="flex">
                    {[...Array(review.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <h5 className="font-semibold mb-2">{review.title}</h5>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No reviews yet. Be the first to review!</p>
        )}
      </section>
    </div>
  );
};

export default ProductDetail;
