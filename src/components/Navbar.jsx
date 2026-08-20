import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Store, LogOut, LayoutDashboard, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
    setUserMenuOpen(false);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-sand-50/90 backdrop-blur-xl border-b border-sand-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setMenuOpen(false)}>
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary-500/30 transition-shadow">
              <Store className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-sand-900 text-xl tracking-tight">ShopNest</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sand-800 hover:text-primary-500 text-sm font-medium transition-colors">Home</Link>
            <Link to="/products" className="text-sand-800 hover:text-primary-500 text-sm font-medium transition-colors">Products</Link>
            {isAuthenticated && !isAdmin && (
              <Link to="/dashboard" className="text-sand-800 hover:text-primary-500 text-sm font-medium transition-colors">Dashboard</Link>
            )}
            {isAdmin && (
              <Link to="/admin" className="text-sand-800 hover:text-primary-500 text-sm font-medium transition-colors">Admin</Link>
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            {isAuthenticated && !isAdmin && (
              <Link
                to="/cart"
                className="relative p-2 rounded-xl text-sand-800 hover:text-sand-900 hover:bg-sand-200 transition-all"
                aria-label="Shopping cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* User menu (desktop) */}
            {isAuthenticated ? (
              <div className="relative hidden md:block">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-sand-200 transition-all"
                  id="user-menu-btn"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-xs font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-sand-900 font-medium">{user?.name?.split(' ')[0]}</span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 card border border-sand-400 shadow-sand-md py-1 animate-slide-up bg-sand-200">
                    {!isAdmin && (
                      <>
                        <Link to="/dashboard" onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-sand-800 hover:bg-sand-300 hover:text-sand-900 transition-colors">
                          <LayoutDashboard className="w-4 h-4" /> Dashboard
                        </Link>
                        <Link to="/orders" onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-sand-800 hover:bg-sand-300 hover:text-sand-900 transition-colors">
                          <Package className="w-4 h-4" /> My Orders
                        </Link>
                        <Link to="/profile" onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-sand-800 hover:bg-sand-300 hover:text-sand-900 transition-colors">
                          <User className="w-4 h-4" /> Profile
                        </Link>
                        <div className="border-t border-sand-400 my-1" />
                      </>
                    )}
                    <button onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      <LogOut className="w-4 h-4" /> Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="btn-secondary text-sm py-2 px-4">Log In</Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-4">Sign Up</Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-xl text-sand-800 hover:text-sand-900 hover:bg-sand-200 transition-all"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-sand-400 bg-sand-200 animate-slide-up">
          <div className="px-4 py-4 space-y-1">
            <Link to="/" onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sand-900 hover:bg-sand-300 text-sm font-medium">Home</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sand-900 hover:bg-sand-300 text-sm font-medium">Products</Link>

            {isAuthenticated && !isAdmin && (
              <>
                <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sand-900 hover:bg-sand-300 text-sm font-medium">Dashboard</Link>
                <Link to="/orders" onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sand-900 hover:bg-sand-300 text-sm font-medium">My Orders</Link>
                <Link to="/profile" onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sand-900 hover:bg-sand-300 text-sm font-medium">Profile</Link>
              </>
            )}
            {isAdmin && (
              <Link to="/admin" onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sand-900 hover:bg-sand-300 text-sm font-medium">Admin Panel</Link>
            )}

            <div className="border-t border-sand-400 pt-3 mt-3">
              {isAuthenticated ? (
                <button onClick={handleLogout} className="w-full text-left px-3 py-2.5 rounded-xl text-red-600 hover:bg-red-50 text-sm font-medium">
                  Log Out
                </button>
              ) : (
                <div className="flex gap-2">
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="flex-1 btn-secondary text-sm text-center py-2">Log In</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="flex-1 btn-primary text-sm text-center py-2">Sign Up</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Click-away for user menu */}
      {userMenuOpen && (
        <div className="fixed inset-0 z-30" onClick={() => setUserMenuOpen(false)} />
      )}
    </header>
  );
};

export default Navbar;
