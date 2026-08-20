import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import { useState } from 'react';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cart, cartCount, loading, clearCart } = useCart();
  const [clearModal, setClearModal] = useState(false);
  const [clearing, setClearing] = useState(false);

  const handleClear = async () => {
    setClearing(true);
    try {
      await clearCart();
      toast.success('Cart cleared');
      setClearModal(false);
    } catch {
      toast.error('Failed to clear cart');
    } finally {
      setClearing(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">My Cart {cartCount > 0 && <span className="text-slate-500 font-normal text-lg">({cartCount} items)</span>}</h1>
        {cartCount > 0 && (
          <button onClick={() => setClearModal(true)} className="flex items-center gap-1.5 text-red-400 hover:text-red-300 text-sm transition-colors">
            <Trash2 className="w-4 h-4" /> Clear Cart
          </button>
        )}
      </div>

      {!cart.items || cart.items.length === 0 ? (
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          description="Add some products to your cart to get started."
          action={<Link to="/products" className="btn-primary px-6">Browse Products</Link>}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {cart.items.map((item) => (
              <CartItem key={item.product._id} item={item} />
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-white font-semibold text-lg mb-4">Order Summary</h2>

              <div className="space-y-3 mb-5">
                {cart.items.map((item) => (
                  <div key={item.product._id} className="flex justify-between text-sm">
                    <span className="text-slate-400 line-clamp-1 flex-1 mr-2">{item.product.name} ×{item.quantity}</span>
                    <span className="text-slate-300 flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/[0.06] pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Subtotal</span>
                  <span className="text-slate-300 font-medium">${cart.totalPrice?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-slate-400 text-sm">Shipping</span>
                  <span className="text-accent-400 text-sm font-medium">
                    {cart.totalPrice >= 50 ? 'Free' : '$5.99'}
                  </span>
                </div>
                <div className="flex justify-between mt-3 pt-3 border-t border-white/[0.06]">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-white font-bold text-lg">
                    ${(cart.totalPrice + (cart.totalPrice >= 50 ? 0 : 5.99)).toFixed(2)}
                  </span>
                </div>
              </div>

              {cart.totalPrice < 50 && (
                <p className="text-xs text-amber-400 mb-4">
                  Add ${(50 - cart.totalPrice).toFixed(2)} more for free shipping!
                </p>
              )}

              <Link to="/checkout" id="proceed-to-checkout" className="btn-primary w-full flex items-center justify-center gap-2 py-3">
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/products" className="btn-secondary w-full flex items-center justify-center gap-2 py-2.5 mt-3 text-sm">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}

      <Modal
        isOpen={clearModal}
        onClose={() => setClearModal(false)}
        onConfirm={handleClear}
        title="Clear Cart"
        message="Are you sure you want to remove all items from your cart?"
        confirmLabel="Clear Cart"
        loading={clearing}
      />
    </div>
  );
};

export default Cart;
