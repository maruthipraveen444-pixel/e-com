import { useState, useEffect, useCallback } from 'react';
import { ShoppingBag, ChevronDown } from 'lucide-react';
import { getAllOrders, updateOrderStatus } from '../services/orderService';
import OrderStatusBadge from '../components/OrderStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllOrders({ limit: 100, ...(filterStatus ? { status: filterStatus } : {}) });
      setOrders(data.orders || []);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [filterStatus]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      toast.success(`Order status updated to ${newStatus}`);
      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-sand-900">Manage Orders</h1>
          <p className="text-sand-700 text-sm mt-1">{orders.length} orders</p>
        </div>

        {/* Status filter */}
        <select
          id="order-status-filter"
          className="input max-w-[180px] text-sand-900 font-semibold"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {orders.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="No orders found" description="Orders will appear here once customers start purchasing." />
      ) : (
        <div className="card overflow-hidden border border-sand-400">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-sand-400 bg-sand-300/50 text-left">
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs">Order</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs hidden md:table-cell">Customer</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs hidden sm:table-cell">Date</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs">Amount</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs">Status</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-300">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-sand-300/30 transition-colors">
                    <td className="px-4 py-3">
                      <p className="text-sand-900 font-bold">#{order._id.slice(-8).toUpperCase()}</p>
                      <p className="text-sand-700 text-xs font-medium">{order.items?.length} item(s)</p>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <p className="text-sand-900 font-semibold">{order.user?.name || 'Unknown'}</p>
                      <p className="text-sand-700 text-xs font-medium">{order.user?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-sand-800 font-medium hidden sm:table-cell">
                      {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-3 text-sand-900 font-bold">${order.totalAmount?.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="relative">
                        <select
                          className="input text-xs py-1.5 px-3 pr-7 appearance-none cursor-pointer min-w-[110px] text-sand-900 font-semibold"
                          value={order.status}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          disabled={updatingId === order._id || order.status === 'Delivered' || order.status === 'Cancelled'}
                          aria-label={`Update order ${order._id.slice(-6)} status`}
                        >
                          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-sand-700 pointer-events-none" />
                        {updatingId === order._id && (
                          <div className="absolute inset-0 flex items-center justify-center bg-sand-300/80 rounded-xl">
                            <svg className="w-4 h-4 animate-spin text-primary-600" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageOrders;
