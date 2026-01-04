import { useEffect, useRef } from 'react';
import { formatPrice } from '../utils/formatters';
import { useCart } from '../context/CartContext';

export default function ProductModal({ product, onClose }) {
    const modalRef = useRef(null);
    const { addToCart, cart } = useCart();

    // Get current quantity in cart if any
    const cartItem = cart.find(item => item.id === product?.id);
    const quantityInCart = cartItem ? cartItem.quantity : 0;
    const isOutOfStock = product?.stock === 0;
    const isMaxStock = product && quantityInCart >= product.stock;

    useEffect(() => {
        // Close on escape
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };

        // Prevent body scroll
        if (product) {
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', handleEsc);
        }

        return () => {
            document.body.style.overflow = 'unset';
            document.removeEventListener('keydown', handleEsc);
        };
    }, [product, onClose]);

    if (!product) return null;

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.2s ease-out'
        }}>
            {/* Backdrop */}
            <div
                onClick={onClose}
                style={{
                    position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(4px)'
                }}
            />

            {/* Modal Content */}
            <div
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                className="modal-content"
                style={{
                    position: 'relative', width: '100%', maxWidth: '900px', maxHeight: '90vh',
                    backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)',
                    boxShadow: 'var(--shadow-lg)', overflow: 'hidden',
                    display: 'flex', flexDirection: 'column',
                    animation: 'scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
            >
                <style>{`
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
          @media (min-width: 768px) {
            .modal-content { flexDirection: row !important; }
            .modal-image { width: 50% !important; height: auto !important; }
            .modal-details { width: 50% !important; padding: 3rem !important; overflow-y: auto; }
          }
          @media (max-width: 767px) {
            .modal-content { flexDirection: column !important; }
            .modal-image { width: 100% !important; height: 300px !important; }
            .modal-details { padding: 1.5rem !important; overflow-y: auto; }
          }
        `}</style>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute', top: '1rem', right: '1rem', zIndex: 10,
                        width: '36px', height: '36px', borderRadius: '50%',
                        background: 'white', border: '1px solid var(--border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', boxShadow: 'var(--shadow-sm)'
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>

                {/* Image Section */}
                <div className="modal-image" style={{ background: '#f9fafb', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
                    />
                </div>

                {/* Details Section */}
                <div className="modal-details" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ marginBottom: 'auto' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                            <span style={{
                                fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)',
                                textTransform: 'uppercase', letterSpacing: '0.05em',
                                background: '#e0e7ff', padding: '0.25rem 0.75rem', borderRadius: '100px'
                            }}>
                                {product.category}
                            </span>
                            {product.rating && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
                                    <svg width="16" height="16" fill="#fbbf24" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                                    <span>{product.rating}</span>
                                </div>
                            )}
                        </div>

                        <h2 style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1.2, marginBottom: '1rem', color: 'var(--text-main)' }}>
                            {product.title}
                        </h2>

                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
                            {product.description}
                        </p>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', padding: '1rem', background: 'var(--background)', borderRadius: '12px' }}>
                            <div>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Price</p>
                                <p className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>{formatPrice(product.price)}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Status</p>
                                {isOutOfStock ? (
                                    <span style={{ color: 'var(--danger)', fontWeight: 600 }}>Out of Stock</span>
                                ) : (
                                    <span style={{ color: 'var(--success)', fontWeight: 600 }}>
                                        {product.stock} items left
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => addToCart(product)}
                        disabled={isOutOfStock || isMaxStock}
                        style={{
                            width: '100%', padding: '1rem',
                            background: (isOutOfStock || isMaxStock) ? 'var(--secondary)' : 'var(--text-main)',
                            color: 'white', borderRadius: '8px', fontWeight: 600, fontSize: '1rem',
                            cursor: (isOutOfStock || isMaxStock) ? 'not-allowed' : 'pointer',
                            opacity: (isOutOfStock || isMaxStock) ? 0.7 : 1,
                            transition: 'var(--transition)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem'
                        }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                        {isOutOfStock ? 'Out of Stock' : isMaxStock ? 'Added Max Quantity' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    );
}
