// src/pages/ProductDetail.jsx
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../api/axiosConfig';
import useFetch from '../hooks/useFetch';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';
import Loader from '../components/Loader';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart, isInCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();


    // useFetch — id o'zgarganda qayta so'rov yuboradi
    const { data: product, loading, error } =
        useFetch(() => getProductById(id), [id]);
    if (loading) return <Loader />;
    if (error) return <div style={{ color: 'red', padding: '40px' }}>{error}</div>;
    if (!product) return null;

    
    return (
        <div style={styles.container}>
            <button onClick={() => navigate(-1)} style={styles.back}>
                ← Orqaga
            </button>
            <div style={styles.card}>
                {/* Rasm */}
                <div style={styles.imgSection}>
                    <img src={product.image} alt={product.title} style={styles.img} />
                </div>
                {/* Ma'lumotlar */}
                <div style={styles.info}>
                    <span style={styles.category}>{product.category}</span>
                    <h1 style={styles.title}>{product.title}</h1>
                    {/* Reyting */}
                    <div style={styles.rating}>
                        {' '.repeat(Math.round(product.rating.rate))}
                        {' '.repeat(5 - Math.round(product.rating.rate))}
                        <span> {product.rating.rate}/5 ({product.rating.count} sharh)</span>
                    </div>
                    <p style={styles.price}>${product.price}</p>
                    <p style={styles.desc}>{product.description}</p>
                    ReactMart — 13 Kunlik React Kursining Yakuniy Loyihasi Sahifa 27
                    {/* Tugmalar */}
                    <div style={styles.actions}>
                        <button
                            onClick={() => addToCart(product)}
                            style={isInCart(product.id) ? styles.addedBtn : styles.addBtn}
                        >
                            {isInCart(product.id) ? ' Savatchada' : ' Savatcha'}
                        </button>
                        <button
                            onClick={() => toggleWishlist(product)}
                            style={styles.wishBtn}
                        >
                            {isInWishlist(product.id) ? ' Wishlistda' : ' Wishlist'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
const styles = {
    container: { maxWidth: '1000px', margin: '0 auto', padding: '30px 20px' },
    back: {
        background: 'transparent', color: '#6366F1', border: 'none',
        fontSize: '16px', cursor: 'pointer', marginBottom: '20px'
    },
    card: {
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px',
        background: '#1E293B', borderRadius: '16px', padding: '30px'
    },
    imgSection: { background: 'white', borderRadius: '12px', padding: '20px' },
    img: { width: '100%', objectFit: 'contain', maxHeight: '350px' },
    info: { display: 'flex', flexDirection: 'column', gap: '14px' },
    category: {
        background: '#312E81', color: '#A5B4FC', padding: '3px 10px',
        borderRadius: '12px', fontSize: '12px', width: 'fit-content'
    },
    title: { color: '#F1F5F9', fontSize: '22px', lineHeight: '1.4', margin: 0 },
    rating: { color: '#F59E0B', fontSize: '16px' },
    price: { color: '#10B981', fontSize: '32px', fontWeight: 'bold', margin: 0 },
    desc: { color: '#94A3B8', lineHeight: '1.7', fontSize: '14px' },
    actions: { display: 'flex', gap: '12px', marginTop: '10px' },
    addBtn: {
        flex: 1, background: '#6366F1', color: 'white', border: 'none',
        borderRadius: '10px', padding: '14px', cursor: 'pointer',
        fontSize: '16px', fontWeight: 'bold'
    },
    addedBtn: {
        flex: 1, background: '#059669', color: 'white', border: 'none',
        borderRadius: '10px', padding: '14px', cursor: 'pointer',
        fontSize: '16px', fontWeight: 'bold'
    },
    wishBtn: {
        background: '#1E3A5F', color: '#EF4444', border: '1px solid #EF4444',
        borderRadius: '10px', padding: '14px 20px', cursor: 'pointer',
        fontSize: '16px'
    },
};
export default ProductDetail;
