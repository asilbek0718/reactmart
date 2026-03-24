// src/pages/CartPage.jsx
import useCart from '../hooks/useCart';
const CartPage = () => {

    const { items, totalItems, totalPrice, removeFromCart,
        updateQuantity, clearCart } = useCart();


    if (items.length === 0) {
        return (
            <div style={styles.empty}>
                <h2> Savatcha bo'sh</h2>
                <p style={{ color: '#94A3B8' }}>Mahsulot qo'shing!</p>
            </div>
        );
    }
    
    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}> Savatcha ({totalItems} mahsulot)</h1>
                <button onClick={clearCart} style={styles.clearBtn}>
                    Tozalash
                </button>
            </div>
            {/* Cart Items */}
            <div style={styles.itemsList}>
                {items.map(item => (
                    <div key={item.id} style={styles.item}>
                        <img src={item.image} alt={item.title} style={styles.itemImg} />
                        <div style={styles.itemInfo}>
                            <p style={styles.itemTitle}>{item.title}</p>
                            <p style={styles.itemPrice}>${item.price}</p>
                        </div>
                        {/* Miqdor boshqaruvi */}
                        <div style={styles.qtyControl}>
                            <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                style={styles.qtyBtn}
                            >-</button>
                            <span style={styles.qty}>{item.quantity}</span>
                            <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                style={styles.qtyBtn}
                            // ReactMart — 13 Kunlik React Kursining Yakuniy Loyihasi Sahifa 29
                            >+</button>
                        </div>
                        <p style={styles.subtotal}>
                            ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <button
                            onClick={() => removeFromCart(item.id)}
                            style={styles.removeBtn}
                        > </button>
                    </div>
                ))}
            </div>
            {/* Jami */}
            <div style={styles.summary}>
                <div style={styles.summaryRow}>
                    <span>Mahsulotlar:</span>
                    <span>{totalItems} ta</span>
                </div>
                <div style={{ ...styles.summaryRow, ...styles.totalRow }}>
                    <span>Jami:</span>
                    <span style={styles.totalPrice}>${totalPrice.toFixed(2)}</span>
                </div>
                <button style={styles.checkoutBtn}>
                    Buyurtma berish
                </button>
            </div>
        </div >
    );
};
const styles = {
    container: { maxWidth: '900px', margin: '0 auto', padding: '30px 20px' },
    header: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' },
    title: { color: '#F1F5F9', fontSize: '24px', margin: 0 },
    clearBtn: {
        background: '#EF4444', color: 'white', border: 'none',
        borderRadius: '8px', padding: '8px 16px', cursor: 'pointer'
    },
    itemsList: { display: 'flex', flexDirection: 'column', gap: '12px' },
    item: {
        background: '#1E293B', borderRadius: '10px', padding: '14px',
        display: 'flex', alignItems: 'center', gap: '16px'
    },
    itemImg: {
        width: '70px', height: '70px', objectFit: 'contain', background: 'white',
        borderRadius: '8px', padding: '6px'
    },
    itemInfo: { flex: 1 },
    itemTitle: { color: '#F1F5F9', fontSize: '14px', margin: '0 0 4px' },
    itemPrice: { color: '#10B981', fontWeight: 'bold', margin: 0 },
    qtyControl: { display: 'flex', alignItems: 'center', gap: '10px' },
    qtyBtn: {
        background: '#334155', color: 'white', border: 'none',
        borderRadius: '6px', width: '28px', height: '28px', cursor: 'pointer',
        fontSize: '16px'
    },
    qty:
    {
        color: '#F1F5F9', fontWeight: 'bold', minWidth: '24px',
        textAlign: 'center'
    },
    subtotal:
    {
        color: '#F59E0B', fontWeight: 'bold', minWidth: '70px',
        textAlign: 'right'
    },
    removeBtn: {
        background: 'transparent', color: '#EF4444', border: 'none',
        cursor: 'pointer', fontSize: '18px'
    },
    summary:
    {
        background: '#1E293B', borderRadius: '12px', padding: '20px',
        marginTop: '20px'
    },
    summaryRow: {
        display: 'flex', justifyContent: 'space-between',
        color: '#94A3B8', marginBottom: '10px', fontSize: '15px'
    },
    totalRow:
    {
        borderTop: '1px solid #334155', paddingTop: '12px',
        marginTop: '8px', fontSize: '18px', color: '#F1F5F9'
    },
    totalPrice: { color: '#10B981', fontWeight: 'bold', fontSize: '22px' },
    checkoutBtn: {
        width: '100%', background: '#6366F1', color: 'white', border: 'none',
        borderRadius: '10px', padding: '14px', cursor: 'pointer',
        fontSize: '16px', fontWeight: 'bold', marginTop: '14px'
    },
    empty:
        { textAlign: 'center', color: '#F1F5F9', padding: '80px' },
};
export default CartPage;    