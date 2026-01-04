import { useCart } from '../context/CartContext';

export default function Header({ setIsCartOpen }) {
    const { totalItems } = useCart();

    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--border)'
        }}>
            <div className="container flex items-center justify-between" style={{ height: '72px' }}>
                <div className="flex items-center gap-2">
                    <div style={{
                        width: '32px', height: '32px', background: 'var(--primary)',
                        borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold" style={{
                        color: 'var(--text-main)',
                        letterSpacing: '-0.5px'
                    }}>
                        BML<span style={{ color: 'var(--primary)' }}>Mart</span>
                    </h1>
                </div>

                <button
                    onClick={() => setIsCartOpen(true)}
                    className="flex items-center justify-center transition"
                    style={{
                        position: 'relative',
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        boxShadow: 'var(--shadow-sm)'
                    }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--text-main)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                    {totalItems > 0 && (
                        <span className="animate-fade-in" style={{
                            position: 'absolute', top: '-2px', right: '-2px',
                            background: 'var(--primary)', color: 'white',
                            fontSize: '0.7rem', fontWeight: '700',
                            minWidth: '20px', height: '20px', borderRadius: '999px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: '2px solid white'
                        }}>
                            {totalItems}
                        </span>
                    )}
                </button>
            </div>
        </header>
    );
}
