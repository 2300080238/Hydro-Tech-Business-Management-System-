import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/store';
import axios from 'axios';
import { toast } from 'react-toastify';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../components/CheckoutForm';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'your_stripe_publishable_key');

const Checkout = () => {
  const navigate = useNavigate();
  const { user, token, cartItems, clearCart } = useStore();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('shipping'); // 'shipping' or 'payment'
  const [clientSecret, setClientSecret] = useState('');
  const [formData, setFormData] = useState({
    fullName: user?.firstName + ' ' + user?.lastName || '',
    phone: user?.phone || '',
    email: user?.email || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    postalCode: user?.address?.postalCode || '',
    country: user?.address?.country || 'India',
    paymentMethod: 'credit_card',
    notes: ''
  });

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const shipping = subtotal > 5000 ? 0 : 200;
  const tax = (subtotal * 0.18).toFixed(2);
  const total = (subtotal + shipping + parseFloat(tax)).toFixed(2);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const startPayment = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.error('Please login first');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/api/payment/create-intent', 
        { amount: total },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setClientSecret(response.data.clientSecret);
      setStep('payment');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to initialize payment');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = async (paymentId) => {
    setLoading(true);
    try {
      const orderData = {
        items: cartItems.map(item => ({
          productId: item._id,
          quantity: item.quantity || 1
        })),
        shippingAddress: {
          fullName: formData.fullName,
          phone: formData.phone,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          country: formData.country
        },
        paymentMethod: formData.paymentMethod,
        paymentStatus: 'completed',
        paymentId: paymentId,
        notes: formData.notes
      };

      const response = await axios.post('/api/orders', orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success('Order placed successfully!');
      clearCart();
      navigate(`/orders/${response.data.order._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const appearance = {
    theme: 'stripe',
    variables: {
      colorPrimary: '#16a34a',
    },
  };

  const options = {
    clientSecret,
    appearance,
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Checkout Content */}
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>

        {step === 'shipping' ? (
          <form onSubmit={startPayment}>
            <div className="card mb-6">
              <h3 className="font-bold text-lg mb-4">Shipping Address</h3>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="input-field col-span-2"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field col-span-2"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input-field col-span-2"
                  required
                />
                <input
                  type="text"
                  name="street"
                  placeholder="Street Address"
                  value={formData.street}
                  onChange={handleChange}
                  className="input-field col-span-2"
                  required
                />
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
                <input
                  type="text"
                  name="postalCode"
                  placeholder="Postal Code"
                  value={formData.postalCode}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  value={formData.country}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>
            </div>

            <div className="card mb-6">
              <h3 className="font-bold text-lg mb-4">Order Notes</h3>
              <textarea
                name="notes"
                placeholder="Add any special instructions or notes..."
                value={formData.notes}
                onChange={handleChange}
                className="input-field"
                rows="3"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-lg"
            >
              {loading ? 'Processing...' : 'Proceed to Payment'}
            </button>
          </form>
        ) : (
          <div className="card">
            <h3 className="font-bold text-lg mb-6">Secure Payment</h3>
            {clientSecret && (
              <Elements stripe={stripePromise} options={options}>
                <CheckoutForm 
                  clientSecret={clientSecret} 
                  onPaymentSuccess={handlePaymentSuccess} 
                  totalAmount={total}
                />
              </Elements>
            )}
            <button 
              onClick={() => setStep('shipping')}
              className="mt-4 text-green-600 hover:underline text-sm font-semibold"
            >
              ← Back to Shipping
            </button>
          </div>
        )}
      </div>

      {/* Order Summary */}
      <div className="card h-fit lg:sticky lg:top-20">
        <h3 className="text-xl font-bold mb-6">Order Summary</h3>
        
        <div className="space-y-3 mb-6 pb-6 border-b max-h-64 overflow-y-auto">
          {cartItems.map(item => (
            <div key={item._id} className="flex justify-between text-sm">
              <span>{item.name} x{item.quantity || 1}</span>
              <span>₹{(item.price * (item.quantity || 1)).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3 mb-6 pb-6 border-b">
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

        <div className="flex justify-between text-xl font-bold text-green-600">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

