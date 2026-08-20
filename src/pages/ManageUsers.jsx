import { useState, useEffect, useCallback } from 'react';
import { Users, Search, ArrowRight, Eye } from 'lucide-react';
import { getAllUsers, getUserOrders } from '../services/userService';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import OrderStatusBadge from '../components/OrderStatusBadge';
import Modal from '../components/Modal';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [userOrders, setUserOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllUsers({ search, limit: 100 });
      setUsers(data.users || []);
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const timeout = setTimeout(fetchUsers, 400);
    return () => clearTimeout(timeout);
  }, [fetchUsers]);

  const viewUser = async (user) => {
    setSelectedUser(user);
    setDetailOpen(true);
    setOrdersLoading(true);
    try {
      const orders = await getUserOrders(user._id);
      setUserOrders(orders);
    } catch {
      setUserOrders([]);
    } finally {
      setOrdersLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-sand-900">Manage Users</h1>
          <p className="text-sand-700 text-sm mt-1 font-medium">{users.length} customers</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sand-700" />
        <input
          type="text"
          id="user-search"
          className="input pl-9"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {users.length === 0 ? (
        <EmptyState icon={Users} title="No users found" description={search ? 'Try adjusting your search.' : 'No customers have registered yet.'} />
      ) : (
        <div className="card overflow-hidden border border-sand-400">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-sand-400 bg-sand-300/50 text-left">
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs">User</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs hidden sm:table-cell">Email</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs hidden md:table-cell">Joined</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs">Role</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-300">
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-sand-300/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0 shadow-sm">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sand-900 font-semibold">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sand-800 font-medium hidden sm:table-cell">{user.email}</td>
                    <td className="px-4 py-3 text-sand-800 font-medium hidden md:table-cell">
                      {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge bg-primary-100 text-primary-800 border border-primary-300 text-xs font-semibold capitalize">{user.role}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => viewUser(user)}
                        className="p-2 rounded-lg text-primary-700 hover:bg-primary-100 hover:text-primary-800 transition-all"
                        aria-label={`View ${user.name}`}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* User Details Modal */}
      {detailOpen && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDetailOpen(false)} />
          <div className="relative card p-6 w-full max-w-lg max-h-[80vh] overflow-y-auto animate-slide-up shadow-2xl bg-sand-200 border border-sand-400 text-sand-900">
            <h2 className="text-sand-900 font-bold text-lg mb-1">{selectedUser.name}</h2>
            <p className="text-sand-700 text-sm mb-4 font-medium">{selectedUser.email}</p>
            <div className="flex gap-2 mb-5">
              <span className="badge bg-primary-100 text-primary-800 border border-primary-300 text-xs font-semibold capitalize">{selectedUser.role}</span>
              <span className="badge bg-sand-300 text-sand-800 border border-sand-400 text-xs font-semibold">
                Joined {new Date(selectedUser.createdAt).toLocaleDateString()}
              </span>
            </div>

            <h3 className="text-sand-900 font-bold mb-3">Order History ({userOrders.length})</h3>
            {ordersLoading ? (
              <div className="flex justify-center py-6">
                <svg className="w-6 h-6 animate-spin text-primary-600" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </div>
            ) : userOrders.length === 0 ? (
              <p className="text-sand-700 text-sm font-medium">No orders yet</p>
            ) : (
              <div className="space-y-2">
                {userOrders.map((order) => (
                  <div key={order._id} className="flex items-center justify-between p-3 bg-sand-100 border border-sand-300 rounded-xl">
                    <div>
                      <p className="text-sand-900 text-sm font-bold">#{order._id.slice(-8).toUpperCase()}</p>
                      <p className="text-sand-700 text-xs font-medium">{new Date(order.createdAt).toLocaleDateString()} · {order.items?.length} items</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <OrderStatusBadge status={order.status} />
                      <span className="text-sand-900 font-bold text-sm">${order.totalAmount?.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button onClick={() => setDetailOpen(false)} className="btn-secondary w-full mt-5">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
