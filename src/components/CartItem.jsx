import { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const CartItem = ({ item }) => {
  const { updateItem, removeItem } = useCart();
  const [updating, setUpdating] = useState(false);

  const handleQuantity = async (newQty) => {
    if (newQty < 1) return;
    setUpdating(true);
    try {
      await updateItem(item.product._id, newQty);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update quantity');
    } finally {
      setUpdating(false);
    }
  };

  const handleRemove = async () => {
    try {
      await removeItem(item.product._id);
      toast.success('Item removed from cart');
    } catch {
      toast.error('Failed to remove item');
    }
  };

  const product = item.product;
  const subtotal = item.price * item.quantity;

  return (
    <div className="flex gap-4 p-4 card hover:border-white/10 transition-all">
      <img
        src={product.image}
        alt={product.name}
        className="w-20 h-20 object-cover rounded-xl flex-shrink-0"
        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=200'; }}
      />

      <div className="flex-1 min-w-0">
        <h4 className="text-white font-medium text-sm line-clamp-2">{product.name}</h4>
        <p className="text-slate-500 text-xs mt-0.5">{product.category}</p>
        <p className="text-primary-400 font-semibold text-sm mt-1">${item.price.toFixed(2)} each</p>
      </div>

      <div className="flex flex-col items-end justify-between gap-2">
        <button
          onClick={handleRemove}
          className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
          aria-label="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleQuantity(item.quantity - 1)}
            disabled={updating || item.quantity <= 1}
            className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.12] transition-all disabled:opacity-30"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="text-white text-sm font-medium w-5 text-center">{item.quantity}</span>
          <button
            onClick={() => handleQuantity(item.quantity + 1)}
            disabled={updating || item.quantity >= product.stock}
            className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.12] transition-all disabled:opacity-30"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>

        <p className="text-white font-bold text-sm">${subtotal.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default CartItem;
