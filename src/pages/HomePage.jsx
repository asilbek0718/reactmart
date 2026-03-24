// src/pages/HomePage.jsx
import { useState, useMemo, memo } from 'react';
import { getAllProducts, getCategories, getProductsByCategory }
    from '../api/axiosConfig';
import useFetch from '../hooks/useFetch';
import ProductCard from './ProductCard'
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
const HomePage = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [sortBy, setSortBy] = useState('default');
    const [searchQuery, setSearchQuery] = useState('');


    //  Parallel API Calls 
    const { data: products, loading: pLoading, error: pError } =
        useFetch(() => getAllProducts(20), []);
    const { data: categories } = useFetch(() => getCategories(), []);


    //  Filter va Sort — useMemo bilan optimizatsiya 
    const filteredProducts = useMemo(() => {
        if (!products) return [];
        let result = [...products];


        // Kategoriya filteri
        if (activeCategory !== 'all') {
            result = result.filter(p => p.category === activeCategory);
        }


        // Qidiruv filteri
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.title.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q)
            );
        }


        // Sort
        switch (sortBy) {
            case 'price-asc': return result.sort((a, b) => a.price - b.price);
            case 'price-desc': return result.sort((a, b) => b.price - a.price);
            case 'rating': return result.sort((a, b) =>
                b.rating.rate - a.rating.rate);
            case 'name': return result.sort((a, b) =>
                a.title.localeCompare(b.title));
            // ReactMart — 13 Kunlik React Kursining Yakuniy Loyihasi Sahifa 22
            default: return result;
        }

        
    }, [products, activeCategory, sortBy, searchQuery]);
    if (pLoading) return <Loader />;
    if (pError) return <ErrorMessage message={pError} />;
    return (
        <div style={styles.container}>
            {/* Hero */}
            <div style={styles.hero}>
                <h1 style={styles.heroTitle}> ReactMart</h1>
                <p style={styles.heroSub}>Eng yaxshi mahsulotlar, eng yaxshi narxlar</p>
            </div>
            {/* Search */}
            <input
                style={styles.search}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder=' Mahsulot qidiring...'
            />
            {/* Controls */}
            <div style={styles.controls}>
                {/* Category Filter */}
                <div style={styles.categoryWrap}>
                    <button
                        style={activeCategory === 'all' ? styles.activeCat : styles.catBtn}
                        onClick={() => setActiveCategory('all')}
                    >Barchasi</button>
                    {categories?.map(cat => (
                        <button key={cat}
                            style={activeCategory === cat ? styles.activeCat : styles.catBtn}
                            onClick={() => setActiveCategory(cat)}
                        >{cat}</button>
                    ))}
                </div>
                {/* Sort */}
                <select
                    style={styles.select}
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                >
                    <option value='default'>Saralash</option>
                    <option value='price-asc'>Narx: Past-Yuqori</option>
                    <option value='price-desc'>Narx: Yuqori-Past</option>
                    <option value='rating'>Reyting</option>
                    <option value='name'>Nom (A-Z)</option>
                </select>
            </div>
            ReactMart — 13 Kunlik React Kursining Yakuniy Loyihasi Sahifa 23
            {/* Product Count */}
            <p style={styles.count}>
                {filteredProducts.length} ta mahsulot topildi
            </p>
            {/* Products Grid */}
            <div style={styles.grid}>
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
            {filteredProducts.length === 0 && (
                <div style={styles.empty}>
                    <p> Mahsulot topilmadi</p>
                </div>
            )}
        </div>
    );
};
const styles = {
    container: { maxWidth: '1200px', margin: '0 auto', padding: '20px' },
    hero: { textAlign: 'center', padding: '40px 0 20px' },
    heroTitle: { fontSize: '40px', color: '#6366F1', margin: 0 },
    heroSub: { color: '#94A3B8', fontSize: '16px' },
    search: {
        width: '100%', padding: '12px 16px', borderRadius: '10px',
        border: '1px solid #334155', background: '#1E293B',
        color: '#F1F5F9', fontSize: '15px', marginBottom: '16px',
        boxSizing: 'border-box'
    },
    controls: {
        display: 'flex', justifyContent: 'space-between', marginBottom: '16px',
        flexWrap: 'wrap', gap: '10px'
    },
    categoryWrap: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
    catBtn: {
        background: '#1E293B', color: '#94A3B8', border: '1px solid #334155',
        borderRadius: '20px', padding: '6px 14px', cursor: 'pointer'
    },
    activeCat: {
        background: '#6366F1', color: 'white', border: 'none',
        borderRadius: '20px', padding: '6px 14px', cursor: 'pointer'
    },
    select: {
        background: '#1E293B', color: '#F1F5F9', border: '1px solid #334155',
        borderRadius: '8px', padding: '7px 12px'
    },
    count: { color: '#64748B', fontSize: '13px', marginBottom: '16px' },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
    },
    empty: { textAlign: 'center', color: '#94A3B8', padding: '60px' },
};
export default HomePage;
