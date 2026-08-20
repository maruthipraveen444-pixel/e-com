import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Edit2, Trash2, Package } from 'lucide-react';
import { getProducts, deleteProduct } from '../services/productService';
import Modal from '../components/Modal';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteModal, setDeleteModal] = useState({ open: false, product: null });
  const [deleting, setDeleting] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProducts({ limit: 100 });
      setProducts(data.products || []);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async () => {
    if (!deleteModal.product) return;
    setDeleting(true);
    try {
      await deleteProduct(deleteModal.product._id);
      toast.success(`"${deleteModal.product.name}" deleted`);
      setDeleteModal({ open: false, product: null });
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-sand-900">Manage Products</h1>
          <p className="text-sand-700 text-sm mt-1">{products.length} products total</p>
        </div>
        <Link to="/admin/products/add" className="btn-primary flex items-center gap-2 self-start sm:self-auto">
          <Plus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sand-700" />
        <input
          type="text"
          id="product-search-admin"
          className="input pl-9"
          placeholder="Search products by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Package} title="No products found" description="Try adjusting your search or add a new product." action={<Link to="/admin/products/add" className="btn-primary">Add First Product</Link>} />
      ) : (
        <div className="card overflow-hidden border border-sand-400">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-sand-400 bg-sand-300/50 text-left">
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs">Product</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs hidden sm:table-cell">Category</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs">Price</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs">Stock</th>
                  <th className="px-4 py-3 text-sand-900 font-bold uppercase tracking-wider text-xs text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-300">
                {filtered.map((product) => (
                  <tr key={product._id} className="hover:bg-sand-300/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded-lg flex-shrink-0 border border-sand-400/60"
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=100'; }}
                        />
                        <span className="text-sand-900 font-semibold line-clamp-1">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className="badge bg-primary-100 text-primary-800 border border-primary-300 text-xs font-semibold">{product.category}</span>
                    </td>
                    <td className="px-4 py-3 text-sand-900 font-bold">${product.price.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={`font-bold ${product.stock === 0 ? 'text-red-700' : product.stock <= 10 ? 'text-amber-800' : 'text-accent-600'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 justify-end">
                        <Link
                          to={`/admin/products/edit/${product._id}`}
                          className="p-2 rounded-lg text-primary-700 hover:bg-primary-100 hover:text-primary-800 transition-all"
                          aria-label="Edit product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteModal({ open: true, product })}
                          className="p-2 rounded-lg text-red-700 hover:bg-red-100 hover:text-red-800 transition-all"
                          aria-label="Delete product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, product: null })}
        onConfirm={handleDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteModal.product?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
      />
    </div>
  );
};

export default ManageProducts;
