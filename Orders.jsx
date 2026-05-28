import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/store';
import axios from 'axios';

const Orders = () => {
  const { user, token } = useStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    fetchOrders();
  }, [token]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data.orders);
    } catch (error) {
      console.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="text-center py-16">
        <p className="text-xl mb-4">Please login to view your orders</p>
        <Link to="/login" className="btn-primary py-2 px-4">Login</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {loading ? (
        <div className="text-center py-16"><p>Loading orders...</p></div>
      ) : orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map(order => (
            <Link key={order._id} to={`/orders/${order._id}`} className="card hover:shadow-lg transition">
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  {order.items[0]?.image && (
                    <img 
                      src={order.items[0].image} 
                      alt={order.items[0].name} 
                      className="w-16 h-16 object-cover rounded"
                    />
                  )}
                  <div>
                    <p className="font-bold text-lg">{order.orderNumber}</p>
                    <p className="text-gray-600 text-sm">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">₹{order.totalAmount.toFixed(2)}</p>
                  <p className={`text-sm font-semibold ${
                    order.status === 'delivered' ? 'text-green-600' :
                    order.status === 'cancelled' ? 'text-red-600' :
                    'text-blue-600'
                  }`}>
                    {order.status.toUpperCase()}
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-600 mt-2">
                {order.items.length} item(s)
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-gray-600 mb-4">No orders yet</p>
          <Link to="/products" className="btn-primary py-2 px-4">Start Shopping</Link>
        </div>
      )}
    </div>
  );
};

export default Orders;
