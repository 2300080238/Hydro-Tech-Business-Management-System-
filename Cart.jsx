import React from 'react';
import { Link } from 'react-router-dom';
import { TrashIcon } from '@heroicons/react/24/solid';
import { useStore } from '../store/store';

const Cart = () => {
  const { cartItems, removeFromCart, updateCartQuantity, clearCart } = useStore();

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const shipping = subtotal > 5000 ? 0 : 200;
  const tax = (subtotal * 0.18).toFixed(2);
  const total = subtotal + shipping + parseFloat(tax);

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Add some products to get started!</p>
        <Link to="/products" className="btn-primary py-3 px-8 text-lg">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {cartItems.map(item => (
              <div key={item._id} className="card flex gap-4">
                <img
                  src={item.images?.[0]?.url || 'https://via.placeholder.com/100'}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded"
                />
                <div className="flex-1">
                  <Link to={`/products/${item._id}`} className="font-bold hover:text-green-600">
                    {item.name}
                  </Link>
                  <p className="text-gray-600 text-sm">{item.category}</p>
                  <p className="text-lg font-bold text-green-600 mt-2">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity || 1}
                    onChange={(e) => updateCartQuantity(item._id, parseInt(e.target.value))}
                    className="input-field w-16 text-center"
                  />
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={clearCart}
            className="mt-6 btn-secondary py-2 px-4"
          >
            Clear Cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="card h-fit lg:sticky lg:top-20">
          <h3 className="text-xl font-bold mb-4">Order Summary</h3>
          <div className="space-y-3 mb-4 pb-4 border-b">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (18%)</span>
              <span>₹{tax}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className={shipping === 0 ? 'text-green-600 font-bold' : ''}>
                {shipping === 0 ? 'FREE' : `₹${shipping}`}
              </span>
            </div>
          </div>
          <div className="flex justify-between text-xl font-bold mb-6">
            <span>Total</span>
            <span className="text-green-600">₹{total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn-primary w-full text-center py-3">
            Proceed to Checkout
          </Link>
          <Link to="/products" className="btn-secondary w-full text-center py-2 mt-2">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
