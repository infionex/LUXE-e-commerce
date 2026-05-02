import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, Search, Grid3x3, LayoutList, Tag, Sparkles, Percent } from 'lucide-react';
import { products, categories, genders } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Best Rated', value: 'rating' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  // ── URL Params as Single Source of Truth ──
  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'All';
  const gender = searchParams.get('gender') || 'All';
  const filter = searchParams.get('filter') || ''; // 'new' | 'sale'
  const sort = searchParams.get('sort') || 'featured';
  const maxPrice = Number(searchParams.get('maxPrice')) || 250;

  // UI Local State
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [tempSearch, setTempSearch] = useState(q);

  // Sync temp search with URL
  useEffect(() => { setTempSearch(q); }, [q]);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v === null || v === 'All' || v === '' || (k === 'maxPrice' && v === 250)) next.delete(k);
      else next.set(k, v);
    });
    setSearchParams(next);
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (q) list = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase()));
    if (category !== 'All') list = list.filter(p => p.category === category);
    if (gender !== 'All') list = list.filter(p => p.gender === gender);
    if (filter === 'new') list = list.filter(p => p.isNew);
    if (filter === 'sale') list = list.filter(p => p.originalPrice !== null);
    list = list.filter(p => p.price <= maxPrice);

    switch (sort) {
      case 'price-asc': return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price);
      case 'rating': return [...list].sort((a, b) => b.rating - a.rating);
      case 'newest': return [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      default: return [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
  }, [q, category, gender, filter, sort, maxPrice]);

  const clearAll = () => setSearchParams({});

  const activeCount = [category !== 'All', gender !== 'All', filter === 'new', filter === 'sale', maxPrice < 250].filter(Boolean).length;

  const isNewPage = filter === 'new';
  const isSalePage = filter === 'sale';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Promo Ticker ── */}
      {(isSalePage || isNewPage) && (
        <div className={`py-2 text-[10px] font-bold tracking-[0.2em] uppercase text-center text-white ${isSalePage ? 'bg-rose-600' : 'bg-emerald-600'}`}>
          <div className="flex justify-center gap-10 overflow-hidden whitespace-nowrap">
            <span className="animate-marquee flex gap-10">
              {[...Array(10)].map((_, i) => (
                <span key={i}>{isSalePage ? 'Limited Time Sale • 40% Off Everything • Free Shipping $100+' : 'New Season Drop • Just Arrived • Shop the Latest Styles'}</span>
              ))}
            </span>
          </div>
        </div>
      )}

      {/* ── Page Header ── */}
      <div className={`text-white py-20 px-6 text-center relative overflow-hidden transition-all duration-500 ${isSalePage ? 'bg-rose-700' : isNewPage ? 'bg-emerald-800' : 'bg-gray-900'}`}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative z-10">
          {isNewPage && <div className="inline-flex items-center gap-2 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4"><Sparkles size={12} /> Just Dropped</div>}
          {isSalePage && <div className="inline-flex items-center gap-2 bg-rose-500 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4"><Percent size={12} /> Limited Time Offer</div>}
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">{isNewPage ? 'New Arrivals' : isSalePage ? 'Season Sale' : category !== 'All' ? category : 'The Collection'}</h1>
          <p className="text-gray-300 text-sm max-w-md mx-auto">{isSalePage ? 'Premium styles at reduced prices. Grab your favorites.' : 'Curated pieces for the modern wardrobe.'}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ── Quick Tabs ── */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {[
            { label: 'All Collection', params: { filter: null, category: 'All', gender: 'All' } },
            { label: '✨ New Arrivals', params: { filter: 'new', category: 'All', gender: 'All' } },
            { label: '🏷️ Season Sale', params: { filter: 'sale', category: 'All', gender: 'All' } },
            { label: "Men's Wear", params: { gender: 'Men', filter: null } },
            { label: "Women's Wear", params: { gender: 'Women', filter: null } },
          ].map(tab => {
            const isActive = tab.params.filter ? filter === tab.params.filter : (tab.params.gender ? gender === tab.params.gender : (!filter && category === 'All' && gender === 'All'));
            return (
              <button key={tab.label} onClick={() => updateParams(tab.params)} className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${isActive ? 'bg-gray-900 text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-400'}`}>
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ── Toolbar ── */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3 flex-1 max-w-md bg-white rounded-xl px-4 py-3 border border-gray-200 shadow-sm focus-within:ring-2 focus-within:ring-amber-100 transition-all">
            <Search size={17} className="text-gray-400 shrink-0" />
            <input type="text" placeholder="Search products..." value={tempSearch} onChange={e => setTempSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && updateParams({ q: tempSearch })} className="flex-1 text-sm outline-none placeholder-gray-400 bg-transparent" />
            {tempSearch && <button onClick={() => { setTempSearch(''); updateParams({ q: null }); }}><X size={15} className="text-gray-400 hover:text-gray-700" /></button>}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${showFilters ? 'bg-gray-900 text-white' : 'bg-white text-gray-700 hover:border-gray-400'}`}>
              <SlidersHorizontal size={16} /> Filters {activeCount > 0 && <span className="bg-amber-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">{activeCount}</span>}
            </button>
            <div className="relative">
              <select value={sort} onChange={e => updateParams({ sort: e.target.value })} className="appearance-none bg-white border border-gray-200 text-sm font-semibold text-gray-700 pl-4 pr-9 py-3 rounded-xl outline-none cursor-pointer">
                {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
            <div className="hidden sm:flex bg-white border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setViewMode('grid')} className={`p-3 ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'text-gray-500'}`}><Grid3x3 size={16} /></button>
              <button onClick={() => setViewMode('list')} className={`p-3 ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'text-gray-500'}`}><LayoutList size={16} /></button>
            </div>
          </div>
        </div>

        {/* ── Filters ── */}
        {showFilters && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8 shadow-sm animate-slide-down grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Categories</p>
              <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-thin">
                {categories.map(c => <button key={c} onClick={() => updateParams({ category: c })} className={`block text-sm ${category === c ? 'text-amber-600 font-bold' : 'text-gray-600 hover:text-gray-900'}`}>{c}</button>)}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Gender</p>
              <div className="space-y-2">
                {genders.map(g => <button key={g} onClick={() => updateParams({ gender: g })} className={`block text-sm ${gender === g ? 'text-amber-600 font-bold' : 'text-gray-600 hover:text-gray-900'}`}>{g}</button>)}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Price Range</p>
              <input type="range" min={0} max={250} value={maxPrice} onChange={e => updateParams({ maxPrice: e.target.value })} className="w-full accent-amber-500" />
              <p className="text-sm font-bold mt-2">${maxPrice}</p>
            </div>
            <div className="flex flex-col justify-end">
              <button onClick={clearAll} className="w-full py-3 text-sm font-bold text-rose-500 border border-rose-100 rounded-xl hover:bg-rose-50 transition-colors">Clear All Filters</button>
            </div>
          </div>
        )}

        {/* ── Grid ── */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Search size={48} className="mx-auto text-gray-200 mb-4" />
            <h3 className="text-xl font-bold text-gray-900">No results found</h3>
            <button onClick={clearAll} className="mt-4 text-amber-600 font-bold">Show all products</button>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5" : "flex flex-col gap-4"}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
