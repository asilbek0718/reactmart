// src/context/CartContext.jsx
import { createContext, useReducer, useMemo, useCallback } from 'react';
export const CartContext = createContext(null);

//  ACTION TYPES 
export const CART_ACTIONS = {
    ADD_ITEM: 'ADD_ITEM',
    REMOVE_ITEM: 'REMOVE_ITEM',
    UPDATE_QTY: 'UPDATE_QTY',
    CLEAR_CART: 'CLEAR_CART',
};

//  INITIAL STATE  
const getInitialState = () => {
    try {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : { items: [], totalItems: 0 };
    } catch { return { items: [], totalItems: 0 }; }
};

// --------------------------- REDUCER-----------------------------------
const cartReducer = (state, action) => {
    let newState;
    switch (action.type) {
        case CART_ACTIONS.ADD_ITEM: {
            const existing = state.items.find(i => i.id === action.payload.id);
            const items = existing
                ? state.items.map(i =>
                    i.id === action.payload.id
                        ? { ...i, quantity: i.quantity + 1 }
                        : i
                )
                : [...state.items, { ...action.payload, quantity: 1 }];
            newState = { ...state, items, totalItems: state.totalItems + 1 };
            break;
        }
        case CART_ACTIONS.REMOVE_ITEM: {
            const item = state.items.find(i => i.id === action.payload);
            const items = state.items.filter(i => i.id !== action.payload);
            newState = {
                ...state,
                items,
                totalItems: state.totalItems - (item?.quantity || 0),
            };
            break;
        }

        case CART_ACTIONS.UPDATE_QTY: {
            const { id, quantity } = action.payload;
            if (quantity <= 0) {
                const item = state.items.find(i => i.id === id);
                return {
                    ...state,
                    items: state.items.filter(i => i.id !== id),
                    totalItems: state.totalItems - (item?.quantity || 0),
                };
            }
            const diff = quantity - (state.items.find(i => i.id === id)?.quantity || 0);
            newState = {
                ...state,
                items: state.items.map(i => i.id === id ? { ...i, quantity } : i),
                totalItems: state.totalItems + diff,
            };
            break;
        }
        case CART_ACTIONS.CLEAR_CART:
            newState = { items: [], totalItems: 0 };
            break;
        default:
            return state;
    }


    // LocalStorage'ga saqlash
    localStorage.setItem('cart', JSON.stringify(newState));
    return newState;
};


// ---------------------------- CartProvider Component----------------------------------
export const CartProvider = ({ children }) => {


    const [state, dispatch] = useReducer(cartReducer, null, getInitialState);


    // useMemo — har render'da qayta hisoblanmasligi uchun
    const totalPrice = useMemo(() =>
        state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
        [state.items]
    );



    // useCallback — action funksiyalar memoize
    const addToCart = useCallback((product) =>
        dispatch({ type: CART_ACTIONS.ADD_ITEM, payload: product }), []);
    const removeFromCart = useCallback((id) =>
        dispatch({ type: CART_ACTIONS.REMOVE_ITEM, payload: id }), []);
    const updateQuantity = useCallback((id, quantity) =>
        dispatch({ type: CART_ACTIONS.UPDATE_QTY, payload: { id, quantity } }), []);
    const clearCart = useCallback(() =>
        dispatch({ type: CART_ACTIONS.CLEAR_CART }), []);
    const isInCart = useCallback((id) =>
        state.items.some(item => item.id === id), [state.items]);
    return (
        <CartContext.Provider value={{
            items: state.items,
            totalItems: state.totalItems,
            totalPrice,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            isInCart,
        }}>
            {children}
        </CartContext.Provider>
    );
};