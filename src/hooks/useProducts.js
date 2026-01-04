import { useState, useEffect, useMemo } from 'react';

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                // Fetching 100 to ensure we have a good variety for filtering
                const res = await fetch('https://dummyjson.com/products?limit=100');
                if (!res.ok) throw new Error('Failed to fetch products');
                const data = await res.json();
                setProducts(data.products);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const categories = useMemo(() => {
        return [...new Set(products.map(p => p.category))];
    }, [products]);

    return { products, categories, loading, error };
};
