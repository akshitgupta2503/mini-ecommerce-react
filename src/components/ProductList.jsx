import ProductCard from './ProductCard';
import { useCart } from '../context/CartContext';

export default function ProductList({ products, onProductClick }) {
    const { cart, addToCart } = useCart();

    // Create a map for fast lookup
    const cartQtyMap = cart.reduce((acc, item) => {
        acc[item.id] = item.quantity;
        return acc;
    }, {});

    if (products.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <h3 className="text-xl" style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                    No products found
                </h3>
                <p style={{ color: 'var(--secondary)' }}>Try adjusting your search or filters.</p>
            </div>
        );
    }

    return (
        <div className="grid" style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '1.5rem', paddingBottom: '4rem'
        }}>
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    quantityInCart={cartQtyMap[product.id] || 0}
                    onAddToCart={addToCart}
                    onProductClick={onProductClick}
                />
            ))}
        </div>
    );
}
