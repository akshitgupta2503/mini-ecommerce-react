import { memo } from 'react';
import { formatPrice } from '../utils/formatters';

const ProductCard = memo(({ product, quantityInCart, onAddToCart, onProductClick }) => {
    const isOutOfStock = product.stock === 0;
    const isMaxStock = quantityInCart >= product.stock;

    return (
        <div className="product-card" style={{
            backgroundColor: 'var(--surface)',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            transition: 'var(--transition)',
            position: 'relative',
            cursor: 'pointer'
        }}
            onClick={() => onProductClick && onProductClick(product)}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--border)';
            }}
        >
            {/* Image Container */}
            <div style={{ position: 'relative', paddingTop: '80%', backgroundColor: '#f9fafb' }}>
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        objectFit: 'contain',
                        padding: '1.5rem',
                        mixBlendMode: 'multiply',
                        transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                {(isOutOfStock) && (
                    <div style={{
                        position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.6)',
                        backdropFilter: 'blur(2px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <span style={{
                            background: 'var(--text-main)', color: 'white',
                            padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 600,
                            textTransform: 'uppercase', letterSpacing: '0.05em'
                        }}>
                            Out of Stock
                        </span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <span style={{
                        fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)',
                        textTransform: 'uppercase', letterSpacing: '0.05em',
                        background: '#e0e7ff', padding: '0.25rem 0.5rem', borderRadius: '4px'
                    }}>
                        {product.category}
                    </span>
                </div>

                <h3 style={{
                    fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem',
                    lineHeight: '1.4',
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                }}>
                    {product.title}
                </h3>

                <div style={{ marginTop: 'auto', paddingTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                            {formatPrice(product.price)}
                        </span>
                        {isMaxStock && !isOutOfStock && (
                            <span style={{ fontSize: '0.75rem', color: 'var(--danger)', fontWeight: 500 }}>
                                Max Stock Reached
                            </span>
                        )}
                    </div>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart(product);
                        }}
                        disabled={isOutOfStock || isMaxStock}
                        className="add-btn"
                        style={{
                            background: (isOutOfStock || isMaxStock) ? 'var(--secondary)' : 'var(--text-main)',
                            color: 'white',
                            width: '40px', height: '40px',
                            borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            opacity: (isOutOfStock || isMaxStock) ? 0.3 : 1,
                            cursor: (isOutOfStock || isMaxStock) ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                            boxShadow: (isOutOfStock || isMaxStock) ? 'none' : '0 4px 12px rgba(0,0,0,0.1)'
                        }}
                        onMouseEnter={(e) => {
                            if (!(isOutOfStock || isMaxStock)) {
                                e.currentTarget.style.transform = 'scale(1.1)';
                                e.currentTarget.style.background = 'var(--primary)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!(isOutOfStock || isMaxStock)) {
                                e.currentTarget.style.transform = 'scale(1)';
                                e.currentTarget.style.background = 'var(--text-main)';
                            }
                        }}
                        title={isMaxStock ? 'Stock Limit Reached' : 'Add to Cart'}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
});

export default ProductCard;
