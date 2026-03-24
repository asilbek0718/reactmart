// src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../constexts/AuthContext'
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';


const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const { totalItems } = useCart();
    const { count: wishlistCount } = useWishlist();
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate('/');
    };


    return (
        <nav style={styles.nav}>
            <Link to='/' style={styles.logo}> ReactMart</Link>

            <div style={styles.links}>
                
                <Link to='/search' style={styles.link}> Qidirish</Link>
                <Link to='/wishlist' style={styles.link}>
                    Wishlist
                    {wishlistCount > 0 && <span style={styles.badge}>{wishlistCount}</span>}
                </Link>
                <Link to='/cart' style={styles.link}>
                    Savatcha
                    {totalItems > 0 && <span style={styles.badge}>{totalItems}</span>}
                </Link>
                {isAuthenticated ? (
                    <div style={styles.userMenu}>
                        <span style={styles.username}> {user?.username}</span>
                        <button onClick={handleLogout} style={styles.logoutBtn}>
                            Chiqish
                        </button>
                    </div>
                ) : (
                    <Link to='/login' style={styles.loginBtn}>Kirish</Link>
                )}
            </div>
        </nav>
    );
};
const styles = {
    nav:
    {
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 20px', height: '65px', background: '#1E293B',
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        boxShadow: '0 2px 20px rgba(0,0,0,0.3)'
    },
    logo:
    {
        color: '#6366F1', fontSize: '22px', fontWeight: 'bold',
        textDecoration: 'none'
    },
    links:
        { display: 'flex', gap: '16px', alignItems: 'center' },
    link:
        { color: '#94A3B8', textDecoration: 'none', position: 'relative' },
    badge:
    {
        background: '#EF4444', color: 'white', borderRadius: '50%',
        padding: '1px 6px', fontSize: '11px', marginLeft: '4px'
    },
    username: { color: '#10B981', fontSize: '14px' },
    logoutBtn: {
        background: '#EF4444', color: 'white', border: 'none',
        borderRadius: '6px', padding: '6px 12px', cursor: 'pointer'
    },
    loginBtn: {
        background: '#6366F1', color: 'white', padding: '7px 16px',
        borderRadius: '8px', textDecoration: 'none', fontSize: '14px'
    },
    userMenu: { display: 'flex', gap: '10px', alignItems: 'center' },
};
export default Navbar