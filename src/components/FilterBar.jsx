import { useDebounce } from '../hooks/useDebounce';
import { useEffect, useState } from 'react';

export default function FilterBar({
    search, setSearch,
    category, setCategory,
    sort, setSort,
    categories,
    onClear
}) {
    const [localSearch, setLocalSearch] = useState(search);
    const debouncedSearch = useDebounce(localSearch, 300);

    useEffect(() => {
        // Only update parent if value changed
        setSearch(debouncedSearch);
    }, [debouncedSearch, setSearch]);

    useEffect(() => {
        setLocalSearch(search);
    }, [search]);

    return (
        <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '1rem',
            marginBottom: '2rem', alignItems: 'center',
            background: 'white', padding: '1.5rem', borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)'
        }}>
            <div style={{ flex: '1 1 200px' }}>
                <input
                    type="text"
                    placeholder="Search items..."
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    style={{
                        width: '100%', padding: '0.75rem 1rem',
                        borderRadius: '8px', border: '1px solid var(--border)',
                        fontSize: '0.875rem', outline: 'none',
                        background: 'var(--background)',
                        color: 'var(--text-main)'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                />
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', flex: '2 1 auto', justifyContent: 'flex-end' }}>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={{
                        padding: '0.75rem 2.5rem 0.75rem 1rem',
                        borderRadius: '8px', border: '1px solid var(--border)',
                        fontSize: '0.875rem', outline: 'none', cursor: 'pointer',
                        background: 'var(--background)',
                        color: 'var(--text-main)',
                        appearance: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                        backgroundPosition: 'right 0.5rem center',
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '1.5em 1.5em',
                        minWidth: '150px'
                    }}
                >
                    <option value="">All Categories</option>
                    {categories.map(cat => (
                        <option key={cat} value={cat} style={{ textTransform: 'capitalize' }}>
                            {cat}
                        </option>
                    ))}
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    style={{
                        padding: '0.75rem 2.5rem 0.75rem 1rem',
                        borderRadius: '8px', border: '1px solid var(--border)',
                        fontSize: '0.875rem', outline: 'none', cursor: 'pointer',
                        background: 'var(--background)',
                        color: 'var(--text-main)',
                        appearance: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                        backgroundPosition: 'right 0.5rem center',
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '1.5em 1.5em',
                        minWidth: '150px'
                    }}
                >
                    <option value="">Sort By</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                </select>

                <button
                    onClick={onClear}
                    style={{
                        padding: '0.75rem 1.5rem',
                        borderRadius: '8px', border: '1px solid var(--border)',
                        fontSize: '0.875rem', fontWeight: 500,
                        background: 'white', color: 'var(--text-secondary)',
                        cursor: 'pointer', transition: 'var(--transition)'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.background = '#f1f5f9';
                        e.target.style.color = 'var(--text-main)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.background = 'white';
                        e.target.style.color = 'var(--text-secondary)';
                    }}
                >
                    Clear
                </button>
            </div>
        </div>
    );
}
