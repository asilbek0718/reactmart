// src/pages/SearchPage.jsx
import { useState, useEffect } from 'react';
import { searchProducts } from '../api/axiosConfig';
import useDebounce from '../hooks/useDebounce';
import ProductCard from './CartPage'
import Loader from '../components/Loader';
const SearchPage = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);


    // useDebounce — foydalanuvchi yozishni to'xtatgandan 600ms o'tgach so'rov yuboradi
    const debouncedQuery = useDebounce(query, 600);
    useEffect(() => {
        if (!debouncedQuery.trim()) { setResults([]); setSearched(false); return; }
        const doSearch = async () => {
            try {
                setLoading(true);
                setSearched(true);
                const data = await searchProducts(debouncedQuery);
                setResults(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        doSearch();
    }, [debouncedQuery]);   // faqat debounced qiymat o'zgarganda


    return (
        <div style={styles.container}>
            <h1 style={styles.title}> Qidiruv</h1>
            <input
                style={styles.input}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder='Mahsulot nomi yoki tavsifini kiriting...'
                autoFocus
            />
            {loading && <Loader />}
            ReactMart — 13 Kunlik React Kursining Yakuniy Loyihasi Sahifa 36
            {!loading && searched && (
                <p style={styles.info}>
                    "{debouncedQuery}" uchun {results.length} natija
                </p>
            )}
            {!loading && results.length > 0 && (
                <div style={styles.grid}>
                    {results.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
            )}
            {!loading && searched && results.length === 0 && (
                <div style={styles.empty}>
                    <p> Hech narsa topilmadi. Boshqa so'z sinab ko'ring.</p>
                </div>
            )}
        </div>
    );
};










const styles = {
    container: { maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' },
    title: { color: '#F1F5F9', marginBottom: '20px' },
    input: {
        width: '100%', padding: '14px 18px', background: '#1E293B',
        border: '2px solid #334155', borderRadius: '12px', color: '#F1F5F9',
        fontSize: '16px', boxSizing: 'border-box', marginBottom: '20px'
    },
    info: { color: '#64748B', marginBottom: '16px' },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: '20px'
    },
    empty: { textAlign: 'center', color: '#94A3B8', padding: '60px' },
};
export default SearchPage;
