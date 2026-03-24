// src/pages/WishlistPage.jsx
import { useNavigate } from 'react-router-dom';
import useWishlist from '../hooks/useWishlist';
import useCart from '../hooks/useCart';


const WishlistPage = () => {
    const { wishlist, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();
    const navigate = useNavigate();
    if (wishlist.length === 0) {


        return (
            <div style={{ textAlign: 'center', padding: '80px', color: '#F1F5F9' }}>
                <h2> Wishlist bo'sh</h2>
                <p style={{ color: '#94A3B8' }}>Yoqtirgan mahsulotlaringizni qo'shing</p>
                <button onClick={() => navigate('/')} style={styles.shopBtn}>
                    Xaridga boring
                </button>
            </div>
        );
    }


    return (
        <div style={styles.container}>
            <h1 style={styles.title}> Wishlist ({wishlist.length})</h1>
            <div style={styles.grid}>
                {wishlist.map(product => (
                    <div key={product.id} style={styles.card}>
                        <img src={product.image} alt={product.title} style={styles.img}
                            onClick={() => navigate(`/product/${product.id}`)} />
                        <div style={styles.info}>
                            <p style={styles.itemTitle}>{product.title}</p>
                            <p style={styles.price}>${product.price}</p>
                        </div>
                        <div style={styles.actions}>
                            <button onClick={() => addToCart(product)} style={styles.addBtn}>
                                Cart
                            </button>
                            <button onClick={() => removeFromWishlist(product.id)}
                                // ReactMart — 13 Kunlik React Kursining Yakuniy Loyihasi Sahifa 32
                            style={styles.removeBtn}> </button>
                    </div>
          </div>
        ))}
        </div>
    </div >
  );
};






const styles = {
    container: { maxWidth: '900px', margin: '0 auto', padding: '30px 20px' },
    title: { color: '#F1F5F9', marginBottom: '20px' },
    grid: { display: 'flex', flexDirection: 'column', gap: '12px' },
    card: {
        background: '#1E293B', borderRadius: '10px', padding: '14px',
        display: 'flex', alignItems: 'center', gap: '16px'
    },
    img: {
        width: '60px', height: '60px', objectFit: 'contain', background: 'white',
        borderRadius: '8px', padding: '4px', cursor: 'pointer'
    },
    info: { flex: 1 },
    itemTitle: { color: '#F1F5F9', fontSize: '14px', margin: '0 0 4px' },
    price: { color: '#10B981', fontWeight: 'bold', margin: 0 },
    actions: { display: 'flex', gap: '8px' },
    addBtn: {
        background: '#6366F1', color: 'white', border: 'none',
        borderRadius: '8px', padding: '7px 12px', cursor: 'pointer'
    },
    removeBtn: {
        background: 'transparent', color: '#EF4444', border: 'none',
        cursor: 'pointer', fontSize: '18px'
    },
    shopBtn: {
        background: '#6366F1', color: 'white', border: 'none',
        borderRadius: '10px', padding: '12px 24px', cursor: 'pointer',
        fontSize: '16px', marginTop: '14px'
    },
};
export default WishlistPage;
