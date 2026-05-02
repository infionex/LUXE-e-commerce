import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'New Arrivals', href: '/shop?filter=new' },
  { label: 'Sale', href: '/shop?filter=sale' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const { cartItemCount, wishlist, setIsCartOpen } = useCart();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const fn = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location]);

  // Navbar is transparent only on homepage when NOT scrolled
  const isTransparent = isHome && !isScrolled;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isTransparent
          ? 'bg-gradient-to-b from-black/60 to-transparent'
          : 'bg-white shadow-sm border-b border-gray-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* ── LOGO ── */}
            <Link
              to="/"
              className={`font-bold text-2xl tracking-tight flex-shrink-0 transition-colors duration-300 ${
                isTransparent ? 'text-white' : 'text-gray-900'
              }`}
            >
              LUXE<span className="text-amber-500">.</span>
            </Link>

            {/* ── DESKTOP NAV LINKS ── */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navLinks.map(link => {
                const isActive = link.href === '/' 
                  ? location.pathname === '/' 
                  : location.pathname + location.search === link.href || (link.href === '/shop' && location.pathname === '/shop' && !location.search);
                
                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`text-sm font-medium tracking-wide transition-all duration-300 relative group ${
                      isTransparent
                        ? 'text-white/90 hover:text-white'
                        : isActive
                          ? 'text-amber-500'
                          : 'text-gray-700 hover:text-amber-500'
                    }`}
                  >
                    {link.label}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-amber-500 transition-all duration-300 ${
                      !isTransparent && isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`} />
                  </Link>
                );
              })}
            </div>

            {/* ── RIGHT ACTIONS ── */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className={`p-2.5 rounded-full transition-all duration-200 ${
                  isTransparent
                    ? 'text-white hover:bg-white/20'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              {/* Wishlist */}
              <Link
                to="/shop"
                className={`relative p-2.5 rounded-full transition-all duration-200 ${
                  isTransparent
                    ? 'text-white hover:bg-white/20'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center leading-none">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className={`relative p-2.5 rounded-full transition-all duration-200 ${
                  isTransparent
                    ? 'text-white hover:bg-white/20'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-amber-500 text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center leading-none">
                    {cartItemCount}
                  </span>
                )}
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`md:hidden p-2.5 rounded-full transition-all duration-200 ml-1 ${
                  isTransparent
                    ? 'text-white hover:bg-white/20'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── MOBILE MENU ── */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-white border-t border-gray-100 px-4 py-4 space-y-1 shadow-lg">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                  location.pathname === link.href
                    ? 'bg-amber-50 text-amber-600'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-amber-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 pb-1 border-t border-gray-100 mt-2">
              <button
                onClick={() => { setSearchOpen(true); setMobileOpen(false); }}
                className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-xl transition-colors"
              >
                <Search size={16} className="text-gray-500" /> Search Products
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── SEARCH MODAL ── */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
          onClick={e => e.target === e.currentTarget && setSearchOpen(false)}
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl p-6 animate-slide-down">
            <div className="flex items-center gap-3 border-b border-gray-200 pb-4 mb-5">
              <Search size={20} className="text-gray-400 shrink-0" />
              <input
                autoFocus
                type="text"
                placeholder="Search for clothes, shoes, accessories..."
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && searchQ) { window.location.href = `/shop?q=${searchQ}`; setSearchOpen(false); }}}
                className="flex-1 text-base outline-none text-gray-900 placeholder-gray-400 bg-transparent"
              />
              <button onClick={() => setSearchOpen(false)} className="text-gray-400 hover:text-gray-700 transition-colors p-1">
                <X size={20} />
              </button>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {['Denim Jacket', 'Summer Dress', 'Sneakers', 'Hoodie', 'Chinos', 'Blazer'].map(term => (
                  <Link
                    key={term}
                    to={`/shop?q=${encodeURIComponent(term)}`}
                    onClick={() => setSearchOpen(false)}
                    className="px-3.5 py-2 bg-gray-100 hover:bg-amber-50 hover:text-amber-600 text-gray-700 rounded-full text-xs font-semibold transition-colors duration-200"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
