// src/context/WishlistContext.jsx
import { createContext, useReducer, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

export const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {

    const [wishlist, setWishlist] = useLocalStorage('wishlist', []);
    
    const addToWishlist = useCallback((product) => {
        setWishlist(prev => {
            if (prev.find(p => p.id === product.id)) return prev;
            return [...prev, product];
        });
    }, [setWishlist]);

    const removeFromWishlist = useCallback((id) => {
        setWishlist(prev => prev.filter(p => p.id !== id));
    }, [setWishlist]);


    const isInWishlist = useCallback((id) =>
        wishlist.some(p => p.id === id), [wishlist]);

    const toggleWishlist = useCallback((product) => {
        if (isInWishlist(product.id)) removeFromWishlist(product.id);
        else addToWishlist(product);
    }, [isInWishlist, addToWishlist, removeFromWishlist]);

    return (
        <WishlistContext.Provider value={{
            wishlist,
            addToWishlist,
            removeFromWishlist,
            isInWishlist,
            toggleWishlist,
            count: wishlist.length,
        }}>
            {children}
        </WishlistContext.Provider>
    );
};
