import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2 } from 'lucide-react';
import { getProductById, updateProduct } from '../services/productService';
import { ProductForm } from './AddProduct';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProductById(id)
      .then(setProduct)
      .catch(() => toast.error('Failed to load product'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data) => {
    setSaving(true);
    try {
      await updateProduct(id, data);
      toast.success('Product updated successfully!');
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update product');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!product) return (
    <div className="text-center py-20">
      <p className="text-sand-800 font-semibold mb-4">Product not found</p>
      <Link to="/admin/products" className="btn-primary">Back to Products</Link>
    </div>
  );

  const initialData = {
    name: product.name,
    description: product.description,
    price: product.price.toString(),
    category: product.category,
    image: product.image || '',
    stock: product.stock.toString(),
  };

  return (
    <div className="max-w-2xl animate-fade-in">
      <Link to="/admin/products" className="inline-flex items-center gap-2 text-sand-700 hover:text-sand-900 text-sm font-semibold mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
          <Edit2 className="w-5 h-5 text-amber-800" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-sand-900">Edit Product</h1>
          <p className="text-sand-700 text-sm font-medium truncate max-w-xs">{product.name}</p>
        </div>
      </div>
      <div className="card p-6 border border-sand-400">
        <ProductForm initialData={initialData} onSubmit={handleSubmit} loading={saving} mode="edit" />
      </div>
    </div>
  );
};

export default EditProduct;
