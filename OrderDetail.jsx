import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useStore } from '../store/store';
import axios from 'axios';

const OrderDetail = () => {
  const { id } = useParams();
  const { token } = useStore();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    fetchOrder();
  }, [id, token]);

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`/api/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrder(response.data.order);
    } catch (error) {
      console.error('Failed to load order');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-16"><p>Loading order details...</p></div>;
  if (!order) return <div className="text-center py-16"><p>Order not found</p></div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Order Details</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="card mb-6">
            <h3 className="font-bold text-lg mb-4">Order Information</h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-gray-600 text-sm">Order Number</dt>
                <dd className="font-semibold">{order.orderNumber}</dd>
              </div>
              <div>
                <dt className="text-gray-600 text-sm">Status</dt>
                <dd className={`font-semibold ${
                  order.status === 'delivered' ? 'text-green-600' :
                  order.status === 'cancelled' ? 'text-red-600' :
                  'text-blue-600'
                }`}>
                  {order.status.toUpperCase()}
                </dd>
              </div>
              <div>
                <dt className="text-gray-600 text-sm">Order Date</dt>
                <dd className="font-semibold">{new Date(order.createdAt).toLocaleDateString()}</dd>
              </div>
              <div>
                <dt className="text-gray-600 text-sm">Payment Status</dt>
                <dd className={`font-semibold ${order.paymentStatus === 'completed' ? 'text-green-600' : 'text-yellow-600'}`}>
                  {order.paymentStatus.toUpperCase()}
                </dd>
              </div>
              {order.paymentId && (
                <div>
                  <dt className="text-gray-600 text-sm">Payment ID</dt>
                  <dd className="font-mono text-xs">{order.paymentId}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="card">
            <h3 className="font-bold text-lg mb-4">Shipping Address</h3>
            <p className="font-semibold">{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.street}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
            <p>{order.shippingAddress.country}</p>
            <p className="mt-2 text-gray-600">{order.shippingAddress.phone}</p>
          </div>
        </div>

        <div>
          <div className="card h-fit">
            <h3 className="font-bold text-lg mb-4">Order Items</h3>
            <div className="space-y-4 mb-6 pb-6 border-b">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold">₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-6 pb-6 border-b">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (18%)</span>
                <span>₹{order.taxAmount}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>₹{order.shippingCost}</span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-bold text-green-600">
              <span>Total</span>
              <span>₹{order.totalAmount.toFixed(2)}</span>
            </div>

            {order.trackingNumber && (
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-gray-600">Tracking Number</p>
                <p className="font-bold">{order.trackingNumber}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
