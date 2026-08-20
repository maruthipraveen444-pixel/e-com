import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star, Package, Shield, Truck, CheckCircle } from 'lucide-react';
import { getProductById } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isAuthenticated, isAdmin } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getProductById(id)
      .then(setProduct)
      .catch(() => setError('Product not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please log in to add items to cart');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product._id, quantity);
      toast.success(`${product.name} added to cart!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error || !product) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <p className="text-slate-400 text-lg mb-4">{error || 'Product not found'}</p>
      <Link to="/products" className="btn-primary">Back to Products</Link>
    </div>
  );

  const inStock = product.stock > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <Link to="/products" className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-dark-800 border border-white/[0.06]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600'; }}
          />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <span className="badge bg-primary-500/20 text-primary-400 border border-primary-500/30 text-xs w-fit mb-3">
            {product.category}
          </span>

          <h1 className="text-3xl font-bold text-white leading-tight mb-3">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
            </div>
            <span className="text-slate-400 text-sm">4.8 (128 reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-extrabold gradient-text">${product.price.toFixed(2)}</span>
          </div>

          {/* Stock status */}
          <div className={`flex items-center gap-2 text-sm mb-6 ${inStock ? 'text-accent-400' : 'text-red-400'}`}>
            {inStock ? (
              <><CheckCircle className="w-4 h-4" /> In Stock{product.stock <= 10 ? ` — only ${product.stock} left` : ''}</>
            ) : (
              <><Package className="w-4 h-4" /> Out of Stock</>
            )}
          </div>

          {/* Description */}
          <div className="card p-5 mb-6">
            <h3 className="text-white font-semibold mb-2">Description</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{product.description}</p>
          </div>

          {/* Quantity + Add to Cart */}
          {!isAdmin && inStock && (
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-3 card px-4 py-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-slate-400 hover:text-white w-6 h-6 flex items-center justify-center"
                >−</button>
                <span className="text-white font-semibold w-6 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="text-slate-400 hover:text-white w-6 h-6 flex items-center justify-center"
                >+</button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={adding}
                id="add-to-cart-btn"
                className="btn-primary flex-1 flex items-center justify-center gap-2 py-3"
              >
                {adding ? (
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <><ShoppingCart className="w-5 h-5" /> Add to Cart</>
                )}
              </button>
            </div>
          )}

          {!isAuthenticated && inStock && (
            <Link to="/login" className="btn-primary flex items-center justify-center gap-2 py-3 mb-6">
              <ShoppingCart className="w-5 h-5" /> Sign In to Add to Cart
            </Link>
          )}

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Truck, label: 'Free Delivery', sub: 'Orders over $50' },
              { icon: Shield, label: 'Secure Payment', sub: '256-bit SSL' },
              { icon: Package, label: 'Easy Returns', sub: '30-day policy' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="card p-3 text-center">
                <Icon className="w-5 h-5 text-primary-400 mx-auto mb-1.5" />
                <p className="text-white text-xs font-medium">{label}</p>
                <p className="text-slate-500 text-xs">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
