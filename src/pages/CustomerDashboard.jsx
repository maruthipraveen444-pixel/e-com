import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Clock, CheckCircle, XCircle, ArrowRight, TrendingUp } from 'lucide-react';
import { getMyOrders } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import OrderStatusBadge from '../components/OrderStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total: orders.length,
    active: orders.filter((o) => ['Pending', 'Confirmed', 'Shipped'].includes(o.status)).length,
    delivered: orders.filter((o) => o.status === 'Delivered').length,
    cancelled: orders.filter((o) => o.status === 'Cancelled').length,
  };

  const recentOrders = orders.slice(0, 5);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">My Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Welcome back, {user?.name?.split(' ')[0]}! 👋</p>
        </div>
        <Link to="/products" className="btn-primary flex items-center gap-2 self-start sm:self-auto">
          <ShoppingBag className="w-4 h-4" /> Shop Now
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Orders', value: stats.total, icon: ShoppingBag, color: 'bg-primary-500/20 text-primary-400' },
          { label: 'Active Orders', value: stats.active, icon: Clock, color: 'bg-amber-500/20 text-amber-400' },
          { label: 'Delivered', value: stats.delivered, icon: CheckCircle, color: 'bg-accent-500/20 text-accent-400' },
          { label: 'Cancelled', value: stats.cancelled, icon: XCircle, color: 'bg-red-500/20 text-red-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-5">
            <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-slate-500 text-xs mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-400" />
            <h2 className="text-white font-semibold">Recent Orders</h2>
          </div>
          <Link to="/orders" className="text-primary-400 hover:text-primary-300 text-sm flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="No orders yet"
            description="Start shopping to see your orders here."
            action={<Link to="/products" className="btn-primary">Browse Products</Link>}
          />
        ) : (
          <div className="divide-y divide-white/[0.04]">
            {recentOrders.map((order) => (
              <Link
                key={order._id}
                to={`/orders/${order._id}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 hover:bg-white/[0.02] transition-colors gap-3"
              >
                <div>
                  <p className="text-white text-sm font-medium">#{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-slate-500 text-xs mt-0.5">
                    {order.items?.length} item(s) · {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <OrderStatusBadge status={order.status} />
                  <span className="text-white font-semibold text-sm">${order.totalAmount?.toFixed(2)}</span>
                  <ArrowRight className="w-4 h-4 text-slate-600" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {[
          { to: '/orders', label: 'My Orders', icon: ShoppingBag, desc: 'Track your orders' },
          { to: '/cart', label: 'View Cart', icon: ShoppingBag, desc: 'Manage your cart' },
          { to: '/profile', label: 'Profile', icon: ShoppingBag, desc: 'Update your info' },
        ].map(({ to, label, desc }) => (
          <Link key={to} to={to} className="card p-4 hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/10 transition-all group">
            <p className="text-white font-medium text-sm group-hover:text-primary-300 transition-colors">{label}</p>
            <p className="text-slate-500 text-xs mt-0.5">{desc}</p>
            <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-primary-400 mt-2 transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CustomerDashboard;
