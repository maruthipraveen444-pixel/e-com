import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, Users, ShoppingBag, DollarSign, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import { getOrderStats } from '../services/orderService';
import { getDashboardStats } from '../services/userService';
import OrderStatusBadge from '../components/OrderStatusBadge';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const PIE_COLORS = { Pending: '#f59e0b', Confirmed: '#3b82f6', Shipped: '#a855f7', Delivered: '#10b981', Cancelled: '#ef4444' };

const AdminDashboard = () => {
  const [orderStats, setOrderStats] = useState(null);
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getOrderStats(), getDashboardStats()])
      .then(([os, us]) => { setOrderStats(os); setUserStats(us); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const pieData = orderStats ? [
    { name: 'Pending', value: orderStats.pendingOrders },
    { name: 'Delivered', value: orderStats.deliveredOrders },
    { name: 'Cancelled', value: orderStats.cancelledOrders },
    { name: 'Active', value: orderStats.totalOrders - orderStats.pendingOrders - orderStats.deliveredOrders - orderStats.cancelledOrders },
  ].filter((d) => d.value > 0) : [];

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-sand-900">Admin Dashboard</h1>
          <p className="text-sand-700 text-sm mt-1 font-medium">Overview of your store performance</p>
        </div>
        <Link to="/admin/products/add" className="btn-primary flex items-center gap-2 text-sm">
          + Add Product
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Revenue" value={`$${orderStats?.revenue?.toFixed(2) || '0.00'}`} icon={DollarSign} color="green" />
        <StatCard title="Total Orders" value={orderStats?.totalOrders || 0} icon={ShoppingBag} color="primary" />
        <StatCard title="Total Products" value={userStats?.totalProducts || 0} icon={Package} color="purple" />
        <StatCard title="Total Customers" value={userStats?.totalUsers || 0} icon={Users} color="amber" />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard title="Pending" value={orderStats?.pendingOrders || 0} icon={ShoppingBag} color="amber" />
        <StatCard title="Delivered" value={orderStats?.deliveredOrders || 0} icon={ShoppingBag} color="green" />
        <StatCard title="Cancelled" value={orderStats?.cancelledOrders || 0} icon={ShoppingBag} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Order Status Pie Chart */}
        {pieData.length > 0 && (
          <div className="card p-6 lg:col-span-1 border border-sand-400">
            <h2 className="text-sand-900 font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary-600" /> Order Status
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={PIE_COLORS[entry.name] || '#6366f1'} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#ede3d4', border: '1px solid #c8b89a', borderRadius: '8px', color: '#1e1209', fontWeight: 'bold' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {pieData.map((d) => (
                <div key={d.name} className="flex items-center gap-2 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[d.name] || '#6366f1' }} />
                  <span className="text-sand-800 font-medium">{d.name}: <span className="text-sand-900 font-bold">{d.value}</span></span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Orders */}
        <div className={`card overflow-hidden border border-sand-400 ${pieData.length > 0 ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          <div className="flex items-center justify-between p-5 border-b border-sand-400 bg-sand-300/40">
            <h2 className="text-sand-900 font-bold">Recent Orders</h2>
            <Link to="/admin/orders" className="text-primary-700 hover:text-primary-800 text-sm font-semibold flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {!orderStats?.recentOrders?.length ? (
            <p className="text-sand-700 text-sm p-6 font-medium">No orders yet</p>
          ) : (
            <div className="divide-y divide-sand-300">
              {orderStats.recentOrders.map((order) => (
                <Link key={order._id} to={`/admin/orders`} className="flex items-center justify-between p-4 hover:bg-sand-300/30 transition-colors">
                  <div>
                    <p className="text-sand-900 text-sm font-bold">#{order._id.slice(-6).toUpperCase()}</p>
                    <p className="text-sand-700 text-xs font-medium">{order.user?.name || 'Unknown'} · {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <OrderStatusBadge status={order.status} />
                    <span className="text-sand-900 font-bold text-sm">${order.totalAmount?.toFixed(2)}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Low Stock Warning */}
      {userStats?.lowStockProducts?.length > 0 && (
        <div className="card p-6 border border-sand-400">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-700" />
            <h2 className="text-sand-900 font-bold">Low Stock Alert</h2>
            <span className="badge bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold ml-auto">
              {userStats.lowStockProducts.length} products
            </span>
          </div>
          <div className="space-y-3">
            {userStats.lowStockProducts.map((p) => (
              <div key={p._id} className="flex items-center justify-between p-2 hover:bg-sand-300/20 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <img src={p.image} alt="" className="w-10 h-10 object-cover rounded-lg border border-sand-400/60" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=100'; }} />
                  <div>
                    <p className="text-sand-900 text-sm font-semibold">{p.name}</p>
                    <p className="text-sand-700 text-xs font-medium">{p.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge border text-xs font-bold ${p.stock === 0 ? 'bg-red-100 text-red-800 border-red-300' : 'bg-amber-100 text-amber-900 border-amber-300'}`}>
                    {p.stock === 0 ? 'Out of Stock' : `${p.stock} left`}
                  </span>
                  <Link to={`/admin/products/edit/${p._id}`} className="text-primary-700 hover:text-primary-800 text-xs font-bold">Edit</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
