import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

const colorMap = {
  White:'#ffffff',Black:'#111111',Gray:'#9ca3af',Navy:'#1e3a5f',Blue:'#3b82f6','Light Blue':'#bfdbfe','Light Wash':'#93c5fd',
  Khaki:'#c9a86c',Olive:'#6b7c3b',Charcoal:'#374151',Tan:'#d4a97a',Beige:'#f5f0e8',Cream:'#fffdd0',Oatmeal:'#e8dcc8',
  Brown:'#7c4a2d',Camel:'#c19a6b',Ivory:'#fffff0',Blush:'#ffb6c1','Dusty Rose':'#d4a0a7',Burgundy:'#800020',
  'Floral Blue':'#4a7fb5','Floral Pink':'#f9a8d4','Black Floral':'#1f2937','Forest Green':'#228b22',
  'Sage Green':'#8fbc8f',Terracotta:'#c7603c','Cobalt Blue':'#0047ab','Washed Blue':'#6b9eb8',
  'Electric Blue':'#007fff','Neon Yellow':'#ccff00',
};

const badgeColors = { Bestseller:'bg-amber-500 text-white', New:'bg-emerald-500 text-white', Sale:'bg-rose-500 text-white', Premium:'bg-violet-600 text-white' };

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [hovered, setHovered] = useState(false);
  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {/* Image */}
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden bg-gray-100" style={{ paddingBottom: '133.33%' }}>
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop'; }}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${hovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
        />
        <img
          src={product.hoverImage || product.image}
          alt=""
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop'; }}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.badge && <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${badgeColors[product.badge] || 'bg-gray-800 text-white'}`}>{product.badge}</span>}
          {discount && <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-100 text-rose-600">-{discount}%</span>}
        </div>

        {/* Side Actions */}
        <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
          <button onClick={e => { e.preventDefault(); toggleWishlist(product); }} className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all ${wishlisted ? 'bg-rose-500 text-white' : 'bg-white text-gray-700 hover:bg-rose-500 hover:text-white'}`}>
            <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <Link to={`/product/${product.id}`} className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md text-gray-700 hover:bg-gray-900 hover:text-white transition-all">
            <Eye size={15} />
          </Link>
        </div>

        {/* Add to Cart overlay */}
        <div className={`absolute bottom-0 inset-x-0 p-3 transition-all duration-300 ${hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <button onClick={e => { e.preventDefault(); addToCart(product, 1, product.sizes[0], product.colors[0]); }} className="w-full bg-gray-900/90 backdrop-blur-sm text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-900 transition-colors flex items-center justify-center gap-2">
            <ShoppingBag size={15} /> Add to Bag
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-amber-600 font-semibold uppercase tracking-wider mb-1">{product.category}</p>
        <Link to={`/product/${product.id}`}><h3 className="font-semibold text-gray-900 text-sm leading-snug hover:text-amber-600 transition-colors line-clamp-2">{product.name}</h3></Link>
        <div className="flex items-center gap-1.5 mt-2">
          <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} size={11} className={s <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />)}</div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>}
          </div>
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 3).map(c => <div key={c} title={c} className="w-3.5 h-3.5 rounded-full border border-gray-200" style={{ backgroundColor: colorMap[c] || '#d1d5db' }} />)}
            {product.colors.length > 3 && <span className="text-xs text-gray-400">+{product.colors.length - 3}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
