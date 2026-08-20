import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, MapPin, CreditCard, Clock } from 'lucide-react';
import { getOrderById } from '../services/orderService';
import OrderStatusBadge from '../components/OrderStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

const STATUS_STEPS = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getOrderById(id)
      .then(setOrder)
      .catch(() => setError('Order not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <p className="text-slate-400 mb-4">{error}</p>
      <Link to="/orders" className="btn-primary">Back to Orders</Link>
    </div>
  );

  const currentStep = order.status === 'Cancelled' ? -1 : STATUS_STEPS.indexOf(order.status);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <Link to="/orders" className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Orders
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">Order #{order._id.slice(-8).toUpperCase()}</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            <Clock className="w-3.5 h-3.5 inline mr-1" />
            Placed {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      {/* Progress tracker */}
      {order.status !== 'Cancelled' && (
        <div className="card p-6 mb-6">
          <div className="flex items-center gap-0">
            {STATUS_STEPS.map((step, idx) => (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    idx <= currentStep ? 'bg-accent-500 text-white' : 'bg-dark-700 text-slate-500'
                  }`}>
                    {idx < currentStep ? '✓' : idx + 1}
                  </div>
                  <span className={`text-xs mt-1.5 font-medium ${idx <= currentStep ? 'text-accent-400' : 'text-slate-500'}`}>
                    {step}
                  </span>
                </div>
                {idx < STATUS_STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 mb-5 transition-all ${idx < currentStep ? 'bg-accent-500' : 'bg-dark-700'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Shipping Address */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-4 h-4 text-primary-400" />
            <h2 className="text-white font-semibold text-sm">Shipping Address</h2>
          </div>
          <div className="text-slate-400 text-sm space-y-1">
            <p className="text-white font-medium">{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.phone}</p>
            <p>{order.shippingAddress.address}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
          </div>
        </div>

        {/* Payment */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-4 h-4 text-accent-400" />
            <h2 className="text-white font-semibold text-sm">Payment</h2>
          </div>
          <p className="text-slate-400 text-sm">{order.paymentMethod}</p>
          <div className="mt-3 pt-3 border-t border-white/[0.06]">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Total Amount</span>
              <span className="text-white font-bold text-base">${order.totalAmount?.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="card overflow-hidden">
        <div className="flex items-center gap-2 p-5 border-b border-white/[0.06]">
          <Package className="w-4 h-4 text-primary-400" />
          <h2 className="text-white font-semibold text-sm">Order Items ({order.items?.length})</h2>
        </div>
        <div className="divide-y divide-white/[0.04]">
          {order.items?.map((item, i) => (
            <div key={i} className="flex gap-4 p-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=100'; }}
              />
              <div className="flex-1">
                <p className="text-white text-sm font-medium">{item.name}</p>
                <p className="text-slate-500 text-xs mt-0.5">Qty: {item.quantity} × ${item.price?.toFixed(2)}</p>
              </div>
              <p className="text-white font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-white/[0.06] flex justify-end">
          <div className="text-right">
            <p className="text-slate-400 text-sm">Order Total</p>
            <p className="text-white font-bold text-xl">${order.totalAmount?.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
