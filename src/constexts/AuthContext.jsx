// src/context/AuthContext.jsx
import { createContext, useContext, useState, useCallback } from 'react';
import { loginUser } from '../api/axiosConfig';
import useLocalStorage from '../hooks/useLocalStorage';
export const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useLocalStorage('user', null);
    const [token, setToken] = useLocalStorage('token', null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    //  LOGIN 
    const login = useCallback(async (username, password) => {
        try {
            setLoading(true);
            setError(null);
            // FakeStore API: username='johnd', password='m38rmF$'
            const data = await loginUser({ username, password });
            setToken(data.token);
            setUser({ username, id: Date.now() });
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);


    //  LOGOUT 
    const logout = useCallback(() => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    }, []);


    const value = {
        user,
        token,
        loading,
        error,
        login,
        logout,
        isAuthenticated: !!token,
    };
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be inside AuthProvider');
    return ctx;
};