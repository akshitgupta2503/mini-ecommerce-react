import { useState, useMemo } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import ProductList from './components/ProductList';
import CartSidebar from './components/CartSidebar';
import ProductModal from './components/ProductModal';
import { useProducts } from './hooks/useProducts';
import { CartProvider } from './context/CartContext';

function AppContent() {
  const { products, categories, loading, error } = useProducts();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(q));
    }

    // Category
    if (category) {
      result = result.filter(p => p.category === category);
    }

    // Sort
    if (sort === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, search, category, sort]);

  const handleClear = () => {
    setSearch('');
    setCategory('');
    setSort('');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header setIsCartOpen={setIsCartOpen} />

      <main className="container animate-fade-in" style={{ padding: '2rem 1.5rem', flex: 1 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto 3rem' }}>
          <h2 className="text-2xl font-bold text-center" style={{ marginBottom: '0.75rem', fontSize: '2rem', letterSpacing: '-0.5px' }}>
            Discover Our Collection
          </h2>
          <p className="text-center" style={{ color: 'var(--secondary)', fontSize: '1.125rem' }}>
            Handpicked essentials for your premium lifestyle.
          </p>
        </div>

        <FilterBar
          search={search} setSearch={setSearch}
          category={category} setCategory={setCategory}
          sort={sort} setSort={setSort}
          categories={categories}
          onClear={handleClear}
        />

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
            <div className="animate-spin" style={{
              width: '40px', height: '40px', border: '3px solid var(--border)',
              borderTopColor: 'var(--primary)', borderRadius: '50%'
            }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } } .animate-spin { animation: spin 1s linear infinite; }`}</style>
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', color: 'var(--danger)', padding: '2rem' }}>
            Error: {error}
          </div>
        ) : (
          <ProductList
            products={filteredProducts}
            onProductClick={setSelectedProduct}
          />
        )}
      </main>

      <footer style={{
        textAlign: 'center', padding: '2rem',
        borderTop: '1px solid var(--border)', color: 'var(--secondary)',
        fontSize: '0.875rem'
      }}>
        <p>&copy; 2026 BMLMart. Built for Mini E-Comm Assignment.</p>
      </footer>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
