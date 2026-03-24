// src/hooks/useWishlist.js
import { useContext } from 'react';
import { WishlistContext } from '../constexts/WishlistContext'
const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within WishlistProvider');
    }
    return context;
};
export default useWishlist;