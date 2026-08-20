import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Package, Image } from 'lucide-react';
import { createProduct } from '../services/productService';
import toast from 'react-hot-toast';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home & Living', 'Sports', 'Beauty', 'Toys', 'Automotive', 'Food & Grocery', 'Other'];

const ProductForm = ({ initialData, onSubmit, loading, mode = 'add' }) => {
  const [form, setForm] = useState(initialData || {
    name: '', description: '', price: '', category: '', image: '', stock: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Product name is required';
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.price || isNaN(form.price) || Number(form.price) < 0) e.price = 'Valid price is required';
    if (!form.category) e.category = 'Category is required';
    if (form.stock === '' || isNaN(form.stock) || Number(form.stock) < 0) e.stock = 'Valid stock quantity is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      price: parseFloat(form.price),
      category: form.category,
      image: form.image.trim() || undefined,
      stock: parseInt(form.stock),
    });
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name */}
        <div className="md:col-span-2">
          <label htmlFor="product-name" className="label">Product Name *</label>
          <input id="product-name" type="text" className={`input ${errors.name ? 'border-red-500' : ''}`} placeholder="e.g. Wireless Headphones Pro" value={form.name} onChange={set('name')} />
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Category */}
        <div>
          <label htmlFor="product-category" className="label">Category *</label>
          <select id="product-category" className={`input ${errors.category ? 'border-red-500' : ''}`} value={form.category} onChange={set('category')}>
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category}</p>}
        </div>

        {/* Price */}
        <div>
          <label htmlFor="product-price" className="label">Price ($) *</label>
          <input id="product-price" type="number" min="0" step="0.01" className={`input ${errors.price ? 'border-red-500' : ''}`} placeholder="0.00" value={form.price} onChange={set('price')} />
          {errors.price && <p className="text-red-400 text-xs mt-1">{errors.price}</p>}
        </div>

        {/* Stock */}
        <div>
          <label htmlFor="product-stock" className="label">Stock Quantity *</label>
          <input id="product-stock" type="number" min="0" className={`input ${errors.stock ? 'border-red-500' : ''}`} placeholder="0" value={form.stock} onChange={set('stock')} />
          {errors.stock && <p className="text-red-400 text-xs mt-1">{errors.stock}</p>}
        </div>

        {/* Image URL */}
        <div>
          <label htmlFor="product-image" className="label">Image URL (optional)</label>
          <input id="product-image" type="url" className="input" placeholder="https://images.unsplash.com/..." value={form.image} onChange={set('image')} />
          <p className="text-xs text-sand-700 font-medium mt-1">Leave empty for default image</p>
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label htmlFor="product-description" className="label">Description *</label>
          <textarea
            id="product-description"
            rows={4}
            className={`input resize-none ${errors.description ? 'border-red-500' : ''}`}
            placeholder="Describe the product features, specifications, and benefits..."
            value={form.description}
            onChange={set('description')}
          />
          {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
        </div>
      </div>

      {/* Image Preview */}
      {form.image && (
        <div>
          <p className="label mb-2 flex items-center gap-1"><Image className="w-3.5 h-3.5" /> Image Preview</p>
          <img
            src={form.image}
            alt="Preview"
            className="w-32 h-32 object-cover rounded-xl border border-sand-400"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} id={`${mode}-product-submit`} className="btn-primary flex items-center gap-2 px-8">
          {loading ? 'Saving...' : mode === 'add' ? '+ Create Product' : 'Save Changes'}
        </button>
        <Link to="/admin/products" className="btn-secondary">Cancel</Link>
      </div>
    </form>
  );
};

const AddProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data) => {
    setLoading(true);
    try {
      await createProduct(data);
      toast.success('Product created successfully!');
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl animate-fade-in">
      <Link to="/admin/products" className="inline-flex items-center gap-2 text-sand-700 hover:text-sand-900 text-sm font-semibold mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center">
          <Package className="w-5 h-5 text-primary-700" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-sand-900">Add New Product</h1>
          <p className="text-sand-700 text-sm font-medium">Fill in the details below</p>
        </div>
      </div>
      <div className="card p-6 border border-sand-400">
        <ProductForm onSubmit={handleSubmit} loading={loading} mode="add" />
      </div>
    </div>
  );
};

export { ProductForm };
export default AddProduct;
