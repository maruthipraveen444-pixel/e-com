import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, CreditCard, CheckCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/orderService';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    fullName: '', phone: '', address: '', city: '', state: '', postalCode: '',
  });

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^\+?[\d\s\-()]{8,15}$/.test(form.phone)) e.phone = 'Invalid phone number';
    if (!form.address.trim()) e.address = 'Address is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.state.trim()) e.state = 'State is required';
    if (!form.postalCode.trim()) e.postalCode = 'Postal code is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const order = await createOrder({ shippingAddress: form });
      await clearCart();
      toast.success('Order placed successfully! 🎉');
      navigate(`/orders/${order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const shipping = cart.totalPrice >= 50 ? 0 : 5.99;
  const grandTotal = (cart.totalPrice || 0) + shipping;

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Add items to your cart before checking out."
          action={<Link to="/products" className="btn-primary">Browse Products</Link>}
        />
      </div>
    );
  }

  const InputField = ({ id, label, field, placeholder, type = 'text', className = '' }) => (
    <div className={className}>
      <label htmlFor={id} className="label">{label}</label>
      <input
        id={id}
        type={type}
        className={`input ${errors[field] ? 'border-red-500' : ''}`}
        placeholder={placeholder}
        value={form[field]}
        onChange={set(field)}
      />
      {errors[field] && <p className="text-red-400 text-xs mt-1">{errors[field]}</p>}
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Shipping Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address */}
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-primary-400" />
                </div>
                <h2 className="text-white font-semibold">Shipping Address</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField id="checkout-name" label="Full Name *" field="fullName" placeholder="Jane Doe" className="sm:col-span-2" />
                <InputField id="checkout-phone" label="Phone Number *" field="phone" placeholder="+1 234 567 8900" type="tel" />
                <InputField id="checkout-postal" label="Postal Code *" field="postalCode" placeholder="12345" />
                <InputField id="checkout-address" label="Street Address *" field="address" placeholder="123 Main Street, Apt 4" className="sm:col-span-2" />
                <InputField id="checkout-city" label="City *" field="city" placeholder="New York" />
                <InputField id="checkout-state" label="State / Province *" field="state" placeholder="NY" />
              </div>
            </div>

            {/* Payment */}
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-accent-500/20 flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-accent-400" />
                </div>
                <h2 className="text-white font-semibold">Payment Method</h2>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl border-2 border-primary-500/50 bg-primary-500/10">
                <CheckCircle className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium text-sm">Cash on Delivery</p>
                  <p className="text-slate-500 text-xs">Pay when your order arrives</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-white font-semibold text-lg mb-4">Order Summary</h2>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1 mb-4">
                {cart.items.map((item) => (
                  <div key={item.product._id} className="flex gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=100'; }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-300 text-xs line-clamp-2">{item.product.name}</p>
                      <p className="text-slate-500 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-white text-sm font-medium flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/[0.06] pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Subtotal</span>
                  <span className="text-slate-300">${cart.totalPrice?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Shipping</span>
                  <span className={shipping === 0 ? 'text-accent-400' : 'text-slate-300'}>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-bold pt-2 border-t border-white/[0.06]">
                  <span className="text-white">Total</span>
                  <span className="text-white text-lg">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                id="place-order-btn"
                disabled={loading}
                className="btn-accent w-full mt-6 py-3 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <><CheckCircle className="w-5 h-5" /> Place Order</>
                )}
              </button>
              <p className="text-xs text-slate-500 text-center mt-3">Cash on Delivery · No payment required now</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
