import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home & Living', 'Sports', 'Beauty', 'Toys', 'Automotive', 'Food & Grocery', 'Other'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name: A–Z' },
];

const ProductCatalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || 'All',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    inStock: searchParams.get('inStock') === 'true',
    sort: searchParams.get('sort') || 'newest',
    page: parseInt(searchParams.get('page')) || 1,
  });

  const [searchInput, setSearchInput] = useState(filters.search);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        sort: filters.sort,
        page: filters.page,
        limit: 12,
        ...(filters.search && { search: filters.search }),
        ...(filters.category !== 'All' && { category: filters.category }),
        ...(filters.minPrice && { minPrice: filters.minPrice }),
        ...(filters.maxPrice && { maxPrice: filters.maxPrice }),
        ...(filters.inStock && { inStock: true }),
      };
      const data = await getProducts(params);
      setProducts(data.products || []);
      setTotal(data.total || 0);
      setPages(data.pages || 1);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProducts();
    // Sync URL params
    const params = {};
    if (filters.search) params.search = filters.search;
    if (filters.category !== 'All') params.category = filters.category;
    if (filters.minPrice) params.minPrice = filters.minPrice;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters.inStock) params.inStock = 'true';
    if (filters.sort !== 'newest') params.sort = filters.sort;
    if (filters.page > 1) params.page = filters.page;
    setSearchParams(params, { replace: true });
  }, [filters, fetchProducts]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: key !== 'page' ? 1 : value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateFilter('search', searchInput.trim());
  };

  const clearFilters = () => {
    setSearchInput('');
    setFilters({ search: '', category: 'All', minPrice: '', maxPrice: '', inStock: false, sort: 'newest', page: 1 });
  };

  const hasActiveFilters = filters.search || filters.category !== 'All' || filters.minPrice || filters.maxPrice || filters.inStock;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">All Products</h1>
        <p className="text-slate-500 text-sm">{total} products found</p>
      </div>

      {/* Search + Sort bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              id="product-search"
              className="input pl-9"
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary px-4">Search</button>
        </form>

        <div className="flex gap-2">
          <select
            id="sort-select"
            className="input"
            value={filters.sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
          >
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`btn-secondary flex items-center gap-2 px-4 ${hasActiveFilters ? 'border-primary-500/50 text-primary-400' : ''}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
            {hasActiveFilters && <span className="w-2 h-2 rounded-full bg-primary-500" />}
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {filterOpen && (
        <div className="card p-5 mb-6 animate-slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Category */}
            <div>
              <label className="label">Category</label>
              <select id="category-filter" className="input" value={filters.category} onChange={(e) => updateFilter('category', e.target.value)}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Min Price */}
            <div>
              <label className="label">Min Price ($)</label>
              <input id="min-price" type="number" min="0" className="input" placeholder="0" value={filters.minPrice} onChange={(e) => updateFilter('minPrice', e.target.value)} />
            </div>

            {/* Max Price */}
            <div>
              <label className="label">Max Price ($)</label>
              <input id="max-price" type="number" min="0" className="input" placeholder="Any" value={filters.maxPrice} onChange={(e) => updateFilter('maxPrice', e.target.value)} />
            </div>

            {/* In Stock */}
            <div className="flex items-end">
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <input
                    id="in-stock-filter"
                    type="checkbox"
                    className="sr-only"
                    checked={filters.inStock}
                    onChange={(e) => updateFilter('inStock', e.target.checked)}
                  />
                  <div className={`w-10 h-6 rounded-full transition-colors ${filters.inStock ? 'bg-primary-500' : 'bg-dark-700'}`} />
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${filters.inStock ? 'translate-x-5' : 'translate-x-1'}`} />
                </div>
                <span className="text-slate-300 text-sm font-medium">In Stock Only</span>
              </label>
            </div>
          </div>

          {hasActiveFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1.5 text-red-400 hover:text-red-300 text-sm mt-4 transition-colors">
              <X className="w-4 h-4" /> Clear All Filters
            </button>
          )}
        </div>
      )}

      {/* Category tabs (quick filter) */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 hide-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => updateFilter('category', cat)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              filters.category === cat
                ? 'bg-primary-500 text-white'
                : 'bg-white/[0.05] text-slate-400 hover:text-white hover:bg-white/[0.1]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : products.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No products found"
          description="Try adjusting your search or filters to find what you're looking for."
          action={<button onClick={clearFilters} className="btn-primary px-6">Clear Filters</button>}
        />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 animate-fade-in">
            {products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
          <Pagination currentPage={filters.page} totalPages={pages} onPageChange={(p) => updateFilter('page', p)} />
        </>
      )}
    </div>
  );
};

export default ProductCatalog;
