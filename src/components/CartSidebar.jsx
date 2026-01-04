import { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';

export default function CartSidebar({ isOpen, onClose }) {
    const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();
    const sidebarRef = useRef(null);

    useEffect(() => {
        // Close on escape
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 100, display: 'flex', justifyContent: 'flex-end',
            pointerEvents: isOpen ? 'auto' : 'none'
        }}>
            {/* Backdrop */}
            <div
                onClick={onClose}
                style={{
                    position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(4px)',
                    animation: 'fadeIn 0.3s'
                }}
            />

            {/* Sidebar */}
            <div
                ref={sidebarRef}
                className="cart-sidebar"
                style={{
                    position: 'relative', width: '100%', maxWidth: '400px', height: '100%',
                    background: 'white', boxShadow: 'var(--shadow-lg)',
                    display: 'flex', flexDirection: 'column',
                    animation: 'slideIn 0.3s ease-out'
                }}
            >
                <style>{`
          @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
        `}</style>

                {/* Header */}
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 className="text-xl font-bold">Your Cart</h2>
                    <button onClick={onClose} style={{ padding: '0.5rem', borderRadius: '50%', background: 'var(--background)', cursor: 'pointer' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                {/* Content */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
                    {cart.length === 0 ? (
                        <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-secondary)' }}>
                            <svg style={{ margin: '0 auto 1rem', color: 'var(--secondary)' }} width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            <p>Your cart is empty.</p>
                            <button
                                onClick={onClose}
                                style={{ marginTop: '1rem', color: 'var(--primary)', fontWeight: 600 }}
                            >
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {cart.map(item => (
                                <div key={item.id} style={{ display: 'flex', gap: '1rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                                    <div style={{ width: '80px', height: '80px', borderRadius: '8px', background: 'var(--background)', padding: '0.5rem', flexShrink: 0 }}>
                                        <img src={item.thumbnail} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', paddingRight: '1rem' }}>{item.title}</h4>
                                            <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{formatPrice(item.price * item.quantity)}</p>
                                        </div>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginBottom: '0.75rem' }}>
                                            {formatPrice(item.price)} each
                                        </p>

                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '6px' }}>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    style={{ px: '0.5rem', height: '28px', width: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                                >-</button>
                                                <span style={{ fontSize: '0.875rem', minWidth: '1.5rem', textAlign: 'center' }}>{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    disabled={item.quantity >= item.stock}
                                                    style={{ px: '0.5rem', height: '28px', width: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: item.quantity >= item.stock ? 0.3 : 1 }}
                                                >+</button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                style={{ fontSize: '0.75rem', color: 'var(--danger)', fontWeight: 500 }}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border)', background: '#f9fafb' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <span style={{ color: 'var(--secondary)' }}>Subtotal</span>
                            <span className="text-xl font-bold">{formatPrice(totalPrice)}</span>
                        </div>
                        <button style={{
                            width: '100%', padding: '1rem', background: 'var(--text-main)', color: 'white',
                            borderRadius: '8px', fontWeight: 600, transition: 'var(--transition)',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                        }}
                            onMouseEnter={(e) => e.target.style.background = 'var(--primary)'}
                            onMouseLeave={(e) => e.target.style.background = 'var(--text-main)'}
                        >
                            Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
