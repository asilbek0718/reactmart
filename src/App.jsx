// src/App.jsx
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './constexts/AuthContext'
import { CartProvider } from './constexts/CartContext'
import { WishlistProvider } from './constexts/WishlistContext'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import LoginPage from './pages/LoginPage';
import SearchPage from './pages/SearchPage';
//  Protected Route 
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to='/login' replace />;
};
//  App Component 
const AppContent = () => (
  <>
    <Navbar />
    <main style={{ minHeight: '100vh', background: '#0F172A', paddingTop: '70px' }}>

      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/product/:id' element={<ProductDetail />} />
        <Route path='/search' element={<SearchPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/cart' element={
          <ProtectedRoute><CartPage /></ProtectedRoute>
        } />
        <Route path='/wishlist' element={
          <ProtectedRoute><WishlistPage /></ProtectedRoute>
        } />
        <Route path='*' element={<Navigate to='/' />} />
      </Routes>
    </main>
  </>
);
//  Context Tree 
const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <AppContent />
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </BrowserRouter>
);
export default App;