import { memo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';


const ProductCard = memo(({ product }) => {

    const navigate = useNavigate();
    const { addToCart, isInCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();


    const handleAddToCart = useCallback((e) => {
        e.stopPropagation();
        addToCart(product);
    }, [product, addToCart]);

    const handleWishlist = useCallback((e) => {
        e.stopPropagation();
        toggleWishlist(product);
    }, [product, toggleWishlist]);
    const inCart = isInCart(product.id);
    const inWishlist = isInWishlist(product.id);


    return (
        <div style={styles.card} onClick={() => navigate(`/product/${product.id}`)}>
            <div style={styles.imgWrap}>
                <img src={product.image} alt={product.title} style={styles.img} />
                <button onClick={handleWishlist} style={styles.wishBtn}>
                    {inWishlist ? ' ' : ' '}
                </button>
            </div>
            <div style={styles.body}>
                <span style={styles.category}>{product.category}</span>
                <h3 style={styles.title}>{product.title}</h3>
                <div style={styles.ratingRow}>
                    <span style={styles.stars}>
                        {' '.repeat(Math.round(product.rating.rate))}
                        {' '.repeat(5 - Math.round(product.rating.rate))}
                    </span>
                    <span style={styles.ratingNum}>
                        {product.rating.rate} ({product.rating.count})
                    </span>
                </div>
                <div style={styles.footer}>
                    <span style={styles.price}>${product.price}</span>
                    <button
                        onClick={handleAddToCart}
                        style={inCart ? styles.addedBtn : styles.addBtn}
                    >
                        {inCart ? " Qo'shildi" : '+ Savatcha'}
                    </button>
                </div>
            </div>
        </div>
    );
});




const styles = {
    card: {
        background: '#1E293B', borderRadius: '12px', overflow: 'hidden',
        cursor: 'pointer', transition: 'transform 0.2s',
        border: '1px solid #334155'
    },
    imgWrap: { position: 'relative', height: '200px', background: 'white' },
    img: { width: '100%', height: '100%', objectFit: 'contain', padding: '16px' },
    wishBtn: {
        position: 'absolute', top: '8px', right: '8px', background: '#1E293B',
        border: 'none', borderRadius: '50%', width: '32px', height: '32px',
        cursor: 'pointer', fontSize: '18px', color: '#EF4444'
    },
    body: { padding: '14px' },
    category: {
        background: '#312E81', color: '#A5B4FC', padding: '2px 8px',
        borderRadius: '12px', fontSize: '11px'
    },
    title: {
        color: '#F1F5F9', fontSize: '13px', margin: '8px 0',
        lineHeight: '1.4',
        display: '-webkit-box', WebkitLineClamp: 2, overflow: 'hidden'
    },
    ratingRow: { display: 'flex', alignItems: 'center', gap: '6px', margin: '6px 0' },
    stars: { color: '#F59E0B', fontSize: '13px' },
    ratingNum: { color: '#64748B', fontSize: '11px' },
    footer: {
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginTop: '10px'
    },
    price: { color: '#10B981', fontWeight: 'bold', fontSize: '18px' },
    addBtn: {
        background: '#6366F1', color: 'white', border: 'none',
        borderRadius: '8px', padding: '7px 12px', cursor: 'pointer', fontSize: '12px'
    },
    addedBtn: {
        background: '#059669', color: 'white', border: 'none',
        borderRadius: '8px', padding: '7px 12px', cursor: 'pointer', fontSize: '12px'
    },
};
ProductCard.displayName = 'ProductCard';
export default ProductCard;
