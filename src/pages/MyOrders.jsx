import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Search } from 'lucide-react';
import { getMyOrders } from '../services/orderService';
import OrderStatusBadge from '../components/OrderStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    getMyOrders()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  const statuses = ['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];
  const filtered = filter === 'All' ? orders : orders.filter((o) => o.status === filter);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-2">My Orders</h1>
      <p className="text-slate-500 text-sm mb-6">{orders.length} orders total</p>

      {/* Status filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === s ? 'bg-primary-500 text-white' : 'bg-white/[0.05] text-slate-400 hover:text-white'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title={filter === 'All' ? 'No orders yet' : `No ${filter} orders`}
          description="Browse products and place your first order!"
          action={<Link to="/products" className="btn-primary px-6">Shop Now</Link>}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => (
            <Link
              key={order._id}
              to={`/orders/${order._id}`}
              className="card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/10 transition-all group"
            >
              <div className="flex gap-4">
                {/* First product image */}
                {order.items?.[0] && (
                  <img
                    src={order.items[0].image}
                    alt=""
                    className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=100'; }}
                  />
                )}
                <div>
                  <p className="text-white font-medium">Order #{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-slate-500 text-sm mt-0.5">
                    {order.items?.length} item(s) · Placed {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {order.items?.slice(0, 2).map((item, i) => (
                      <span key={i} className="text-xs text-slate-500">{item.name}{order.items.length > 2 && i === 1 ? ` +${order.items.length - 2} more` : ''}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <OrderStatusBadge status={order.status} />
                <span className="text-white font-bold">${order.totalAmount?.toFixed(2)}</span>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-primary-400 transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
