import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Notification from './components/Notification';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
}

function Layout() {
  const { pathname } = useLocation();
  const isCheckout = pathname === '/checkout';

  return (
    <div className="flex flex-col min-h-screen">
      {!isCheckout && <Navbar />}
      <main className={`flex-grow ${!isCheckout ? 'pt-16 lg:pt-20' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isCheckout && <Footer />}
      {!isCheckout && <CartDrawer />}
      <Notification />
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4 bg-gray-50">
      <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mb-2">
        <span className="font-display text-4xl font-bold text-amber-500">404</span>
      </div>
      <h1 className="font-display text-4xl font-bold text-gray-900">Page Not Found</h1>
      <p className="text-gray-500 max-w-sm">The page you're looking for doesn't exist or has been moved.</p>
      <a href="/" className="mt-4 px-7 py-3.5 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-colors">Go Home</a>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <Layout />
      </Router>
    </CartProvider>
  );
}
