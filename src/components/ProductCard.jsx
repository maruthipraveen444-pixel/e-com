import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye, Star, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated, isAdmin } = useAuth();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please log in to add items to cart');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product._id, 1);
      toast.success(`${product.name} added to cart!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  const isOutOfStock = product.stock === 0;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group card overflow-hidden hover:border-primary-500/50 transition-all duration-300 hover:shadow-sand-md hover:-translate-y-0.5 flex flex-col bg-sand-200 border-sand-400"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-sand-300">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400';
          }}
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-sand-900/60 flex items-center justify-center">
            <span className="badge bg-red-100 text-red-700 border border-red-300 text-sm px-3 py-1">Out of Stock</span>
          </div>
        )}
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="badge bg-sand-50/90 text-sand-800 backdrop-blur-sm text-xs border border-sand-400">
            {product.category}
          </span>
        </div>
        {/* Quick view */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-sand-900/20">
          <span className="flex items-center gap-1.5 bg-sand-50/90 text-sand-900 text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm shadow-sand-sm">
            <Eye className="w-3.5 h-3.5" /> View Details
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sand-900 font-semibold text-sm line-clamp-2 group-hover:text-primary-600 transition-colors leading-tight mb-1 font-sans">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-gold-500 text-gold-500" />
          ))}
          <span className="text-xs text-sand-700 ml-1">(4.8)</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div>
            <p className="text-primary-600 font-bold text-lg">${product.price.toFixed(2)}</p>
            {product.stock > 0 && product.stock <= 10 && (
              <p className="text-amber-700 text-xs flex items-center gap-1">
                <Package className="w-3 h-3" /> Only {product.stock} left
              </p>
            )}
          </div>

          {!isAdmin && (
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock || adding}
              className="p-2.5 rounded-xl bg-primary-500/10 border border-primary-500/30 text-primary-600 hover:bg-primary-500 hover:text-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
              aria-label="Add to cart"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
