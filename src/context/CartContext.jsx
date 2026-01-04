import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within a CartProvider');
    return context;
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        try {
            const stored = localStorage.getItem('mini-ecomm-cart');
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Failed to parse cart from local storage', error);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('mini-ecomm-cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = useCallback((product) => {
        setCart((prev) => {
            const existingIndex = prev.findIndex((item) => item.id === product.id);
            if (existingIndex >= 0) {
                const existingItem = prev[existingIndex];
                if (existingItem.quantity >= product.stock) {
                    return prev;
                }
                const newCart = [...prev];
                newCart[existingIndex] = { ...existingItem, quantity: existingItem.quantity + 1 };
                return newCart;
            } else {
                return [...prev, { ...product, quantity: 1 }];
            }
        });
    }, []);

    const removeFromCart = useCallback((productId) => {
        setCart((prev) => prev.filter((item) => item.id !== productId));
    }, []);

    const updateQuantity = useCallback((productId, newQuantity) => {
        setCart((prev) => {
            return prev.map((item) => {
                if (item.id === productId) {
                    if (newQuantity > item.stock) return item;
                    if (newQuantity < 1) return null;
                    return { ...item, quantity: newQuantity };
                }
                return item;
            }).filter(Boolean);
        });
    }, []);

    const totalItems = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
    const totalPrice = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);

    const value = useMemo(() => ({
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        totalItems,
        totalPrice,
    }), [cart, addToCart, removeFromCart, updateQuantity, totalItems, totalPrice]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
