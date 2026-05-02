import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Truck, RefreshCcw, Shield, ChevronRight, ArrowLeft, Plus, Minus, Check } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const colorMap = {
  White:'#ffffff',Black:'#111111',Gray:'#9ca3af',Navy:'#1e3a5f',Blue:'#3b82f6','Light Blue':'#bfdbfe','Light Wash':'#93c5fd',
  Khaki:'#c9a86c',Olive:'#6b7c3b',Charcoal:'#374151',Tan:'#d4a97a',Beige:'#f5f0e8',Cream:'#fffdd0',Oatmeal:'#e8dcc8',
  Brown:'#7c4a2d',Camel:'#c19a6b',Ivory:'#fffff0',Blush:'#ffb6c1','Dusty Rose':'#d4a0a7',Burgundy:'#800020',
  'Floral Blue':'#4a7fb5','Floral Pink':'#f9a8d4','Black Floral':'#1f2937','Forest Green':'#228b22',
  'Sage Green':'#8fbc8f',Terracotta:'#c7603c','Cobalt Blue':'#0047ab','Washed Blue':'#6b9eb8',
  'Electric Blue':'#007fff','Neon Yellow':'#ccff00',
};

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const product = products.find(p => p.id === Number(id));
  const [selSize, setSelSize] = useState(null);
  const [selColor, setSelColor] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);

  const related = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);
  const wishlisted = isWishlisted(product?.id);
  const imgs = product ? [product.image, product.hoverImage, product.image, product.hoverImage] : [];

  useEffect(() => {
    if (product) { setSelColor(product.colors[0]); setSelSize(null); setActiveImg(0); setAdded(false); setQty(1); }
  }, [id]);

  if (!product) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
      <p className="text-2xl font-bold text-gray-900">Product not found</p>
      <Link to="/shop" className="text-amber-600 hover:text-amber-700 font-semibold flex items-center gap-2"><ArrowLeft size={16} />Back to Shop</Link>
    </div>
  );

  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  const handleAdd = () => {
    if (!selSize) { alert('Please select a size'); return; }
    addToCart(product, qty, selSize, selColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const badgeColors = { Bestseller:'bg-amber-500 text-white', New:'bg-emerald-500 text-white', Sale:'bg-rose-500 text-white', Premium:'bg-violet-600 text-white' };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <nav className="flex items-center gap-2 text-xs text-gray-500 flex-wrap">
          <Link to="/" className="hover:text-amber-600 transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-amber-600 transition-colors">Shop</Link>
          <ChevronRight size={12} />
          <Link to={`/shop?category=${product.category}`} className="hover:text-amber-600 transition-colors">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-gray-900 font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-gray-100" style={{width:'100%', paddingBottom:'125%'}}>
              <img src={imgs[activeImg]} alt={product.name} className="absolute inset-0 w-full h-full object-cover transition-all duration-500" />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${badgeColors[product.badge]}`}>{product.badge}</span>
                </div>
              )}
            </div>
            <div className="grid grid-cols-4 gap-3">
              {imgs.map((img,i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`rounded-xl overflow-hidden aspect-square border-2 transition-all ${activeImg===i?'border-amber-500 shadow-md':'border-transparent hover:border-gray-200'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-amber-600 text-xs font-bold tracking-widest uppercase mb-2">{product.category} · {product.gender}</p>
                <h1 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">{product.name}</h1>
              </div>
              <button onClick={() => toggleWishlist(product)} className={`p-3 rounded-xl border-2 transition-all shrink-0 ${wishlisted?'border-rose-500 bg-rose-50 text-rose-500':'border-gray-200 text-gray-400 hover:border-rose-300 hover:text-rose-400'}`}>
                <Heart size={20} fill={wishlisted?'currentColor':'none'} />
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-4">
              <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} size={16} className={s<=Math.round(product.rating)?'text-amber-400 fill-amber-400':'text-gray-200 fill-gray-200'} />)}</div>
              <span className="font-semibold text-gray-900 text-sm">{product.rating}</span>
              <span className="text-gray-400 text-sm">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-5">
              <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              {product.originalPrice && <><span className="text-xl text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span><span className="bg-rose-100 text-rose-600 text-xs font-bold px-2.5 py-1 rounded-full">-{discount}% OFF</span></>}
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mt-5">{product.description}</p>

            {/* Color */}
            <div className="mt-8">
              <p className="font-semibold text-gray-900 text-sm mb-3">Color: <span className="font-normal text-gray-600">{selColor}</span></p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map(c => (
                  <button key={c} title={c} onClick={() => setSelColor(c)} className={`w-9 h-9 rounded-full border-[3px] transition-all ${selColor===c?'border-amber-500 scale-110 shadow-md':'border-transparent hover:border-gray-300'}`} style={{backgroundColor:colorMap[c]||'#d1d5db'}} />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-7">
              <div className="flex items-center justify-between mb-3">
                <p className="font-semibold text-gray-900 text-sm">Size: <span className="font-normal text-gray-600">{selSize||'Select a size'}</span></p>
                <button className="text-xs text-amber-600 hover:text-amber-700 font-semibold underline underline-offset-2">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => (
                  <button key={s} onClick={() => setSelSize(s)} className={`px-4 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${selSize===s?'border-gray-900 bg-gray-900 text-white':'border-gray-200 text-gray-700 hover:border-gray-400'}`}>{s}</button>
                ))}
              </div>
              {!selSize && <p className="text-xs text-rose-500 mt-2 font-medium">* Please select a size to continue</p>}
            </div>

            {/* Qty + Cart */}
            <div className="mt-8 flex gap-3">
              <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1,q-1))} className="px-3.5 py-3 hover:bg-gray-100 transition-colors"><Minus size={16} /></button>
                <span className="px-4 py-3 font-bold text-gray-900 min-w-[44px] text-center">{qty}</span>
                <button onClick={() => setQty(q => q+1)} className="px-3.5 py-3 hover:bg-gray-100 transition-colors"><Plus size={16} /></button>
              </div>
              <button onClick={handleAdd} className={`flex-1 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${added?'bg-emerald-500 text-white':!selSize?'bg-gray-200 text-gray-400 cursor-not-allowed':'bg-gray-900 text-white hover:bg-amber-500'}`}>
                {added?<><Check size={18}/> Added!</>:<><ShoppingBag size={18}/> Add to Bag</>}
              </button>
            </div>

            {/* Trust */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[{icon:Truck,text:'Free Shipping $100+'},{icon:RefreshCcw,text:'30-Day Returns'},{icon:Shield,text:'Secure Checkout'}].map(({icon:Icon,text}) => (
                <div key={text} className="flex flex-col items-center text-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <Icon size={18} className="text-amber-500" />
                  <span className="text-[11px] font-semibold text-gray-600">{text}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="mt-10 border-t border-gray-100 pt-6">
              <div className="flex gap-1 border-b border-gray-100 mb-5">
                {['Description','Size Guide','Reviews'].map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2.5 text-sm font-semibold transition-all border-b-2 -mb-px ${activeTab===tab?'border-amber-500 text-amber-600':'border-transparent text-gray-500 hover:text-gray-700'}`}>{tab}</button>
                ))}
              </div>
              <div className="text-sm text-gray-600 leading-relaxed">
                {activeTab === 'Description' && <div><p>{product.description}</p><ul className="list-disc list-inside space-y-1 mt-3 text-gray-500"><li>Premium quality materials</li><li>Machine washable (cold water)</li><li>Ethically sourced & manufactured</li><li>Multiple colors & sizes available</li></ul></div>}
                {activeTab === 'Size Guide' && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead><tr className="bg-gray-50">{['Size','Chest (in)','Waist (in)','Length (in)'].map(h => <th key={h} className="text-left p-3 font-semibold text-gray-700 border border-gray-200">{h}</th>)}</tr></thead>
                      <tbody>{[['XS','32-34','26-28','26'],['S','35-37','29-31','27'],['M','38-40','32-34','28'],['L','41-43','35-37','29'],['XL','44-46','38-40','30']].map(r => <tr key={r[0]} className="hover:bg-amber-50 transition-colors">{r.map((v,i) => <td key={i} className="p-3 border border-gray-200">{v}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                )}
                {activeTab === 'Reviews' && (
                  <div className="space-y-4">
                    {[{name:'Jamie K.',rating:5,date:'2 weeks ago',text:'Incredible quality — runs true to size. The fabric feels premium and the fit is perfect.'},{name:'Taylor M.',rating:4,date:'1 month ago',text:'Love the style, color is exactly as shown. Shipping was very fast!'}].map((r,i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-xs font-bold text-amber-700">{r.name[0]}</div>
                            <span className="font-semibold text-gray-900 text-sm">{r.name}</span>
                          </div>
                          <span className="text-xs text-gray-400">{r.date}</span>
                        </div>
                        <div className="flex gap-0.5 mb-2">{[...Array(r.rating)].map((_,s) => <Star key={s} size={12} className="text-amber-400 fill-amber-400" />)}</div>
                        <p className="text-xs text-gray-600">{r.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-24">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl font-bold text-gray-900">You May Also Like</h2>
              <Link to="/shop" className="text-sm font-semibold text-gray-600 hover:text-amber-600 flex items-center gap-1">View All <ChevronRight size={15} /></Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
