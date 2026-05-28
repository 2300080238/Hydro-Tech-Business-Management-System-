import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await axios.get('/api/products/featured');
        setFeaturedProducts(response.data.products);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20 rounded-lg mb-16 px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Quality Agricultural Equipment & Supplies
            </h1>
            <p className="text-lg mb-8 text-green-100">
              Your trusted partner for agricultural motors, pipes, pumps, and equipment. Serving farmers and businesses with premium quality products at best prices.
            </p>
            <div className="flex gap-4">
              <Link to="/products" className="btn bg-white text-green-700 hover:bg-green-50 text-lg px-8 py-3">
                Shop Now
              </Link>
              <Link to="/about" className="btn border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-3">
                Learn More
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1589923188900-85dae523342b?w=800"
              alt="Agricultural Equipment"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 mb-16">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <p className="text-gray-600 mt-2">Handpicked quality equipment for your farm</p>
          </div>
          <Link to="/products" className="text-green-600 font-bold hover:underline">
            View All Products →
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="py-16 mb-16 bg-white rounded-xl shadow-sm border border-gray-100 px-8">
        <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              icon: '🏆',
              title: 'Premium Quality',
              description: 'All products are tested and certified for durability and performance'
            },
            {
              icon: '💰',
              title: 'Best Prices',
              description: 'Competitive pricing with regular discounts and offers'
            },
            {
              icon: '🚚',
              title: 'Fast Delivery',
              description: 'Express shipping across the country with tracking support'
            },
            {
              icon: '🛠️',
              title: 'Expert Support',
              description: 'Dedicated customer support team ready to help you 24/7'
            },
            {
              icon: '🛡️',
              title: 'Warranty',
              description: 'All products come with manufacturer warranty and service'
            },
            {
              icon: '🔄',
              title: 'Easy Returns',
              description: '30-day money-back guarantee for complete peace of mind'
            }
          ].map((feature, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="font-bold text-xl mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Product Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Motors', img: 'https://th.bing.com/th/id/OIP.7dIEFK4AQ12uj8vp4RqyRgHaHa?w=188&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
            { name: 'Pipes', img: 'https://th.bing.com/th/id/OIP.hzhidhT8VliBk0qMnRcdFQHaHa?w=193&h=193&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
            { name: 'Pumps', img: 'https://th.bing.com/th/id/OIP.514XomRK_s7uqrZRaQzbpwHaHa?w=207&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
            { name: 'Fittings', img: 'https://th.bing.com/th/id/OIP.JKJOeMPkd-g7MGXcKTlSZAHaHI?w=166&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
            { name: 'Filters', img: 'https://th.bing.com/th/id/OIP.uufC8FGKgHq74Fy-kWJBnQHaHa?w=192&h=192&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
            { name: 'Spare Parts', img: 'https://th.bing.com/th/id/OIP.lnC6L296ahfANnM1msWAXAHaHZ?w=173&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
            { name: 'Accessories', img: 'https://th.bing.com/th/id/OIP.lyy9Dt3w5Tqr0ZkQS8XCJwHaH5?w=180&h=192&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
            { name: 'Tools', img: 'https://th.bing.com/th/id/OIP.lyy9Dt3w5Tqr0ZkQS8XCJwHaH5?w=180&h=192&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' }
          ].map((cat, i) => (
            <Link key={i} to={`/products?category=${cat.name.toLowerCase()}`} className="card group text-center overflow-hidden p-0 hover:shadow-lg transition-all duration-300">
              <div className="h-40 overflow-hidden">
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold group-hover:text-green-600 transition-colors">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
