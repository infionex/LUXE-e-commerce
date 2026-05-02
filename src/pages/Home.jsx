import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Star, Truck, RefreshCcw, Shield, Headphones } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const slides = [
  { id:1, heading:'Dress Without\nLimits', sub:'New Summer Collection 2025', cta:'Shop Now', image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
  { id:2, heading:'Curated for\nEvery Moment', sub:'Premium Essentials & Statement Pieces', cta:'Shop Women', image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
  { id:3, heading:'Effortlessly\nModern', sub:"Men's Resort Capsule", cta:'Shop Men', image:'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
];

const cats = [
  { name:"Men's", image:'https://images.unsplash.com/photo-1617137968427-85924c800a22?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', link:'/shop?gender=Men' },
  { name:"Women's", image:'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', link:'/shop?gender=Women' },
  { name:'Activewear', image:'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', link:'/shop?category=Activewear' },
  { name:'Footwear', image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', link:'/shop?category=Shoes' },
];

const feats = [
  { icon:Truck, title:'Free Shipping', desc:'On all orders over $100' },
  { icon:RefreshCcw, title:'Easy Returns', desc:'30-day no-hassle policy' },
  { icon:Shield, title:'Secure Payment', desc:'256-bit SSL encrypted' },
  { icon:Headphones, title:'24/7 Support', desc:'Dedicated customer care' },
];

const reviews = [
  { name:'Sophia R.', role:'Fashion Blogger', rating:5, text:'The quality is exceptional. The Merino sweater became my most complimented item this season.', avatar:'https://images.unsplash.com/photo-1494790108755-2616b612b005?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
  { name:'Marcus L.', role:'Product Designer', rating:5, text:'Finally a brand that nails both style and fit. The slim chinos and Oxford shirt are daily staples.', avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
  { name:'Ava C.', role:'Creative Director', rating:5, text:"The cashmere turtleneck is worth every penny. I've bought it in three colors.", avatar:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
];

const igPosts = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1617922001439-4a2e6562f328?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
];

const ticker = ['New Summer Drop','•','Free Shipping Over $100','•','Premium Quality','•','Easy 30-Day Returns','•','New Summer Drop','•','Free Shipping Over $100','•','Premium Quality','•','Easy 30-Day Returns','•'];

function useInView(th = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold: th });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [th]);
  return [ref, inView];
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [activeReview, setActiveReview] = useState(0);
  const featured = products.filter(p => p.featured);

  const [catRef, catIn] = useInView();
  const [featRef, featIn] = useInView();
  const [statsRef, statsIn] = useInView();
  const [testRef, testIn] = useInView();

  useEffect(() => { const t = setInterval(() => setSlide(s => (s+1) % slides.length), 5500); return () => clearInterval(t); }, []);
  useEffect(() => { const t = setInterval(() => setActiveReview(a => (a+1) % reviews.length), 4500); return () => clearInterval(t); }, []);

  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
        {slides.map((s,i) => (
          <div key={s.id} className={`absolute inset-0 transition-opacity duration-1000 ${i===slide?'opacity-100':'opacity-0'}`}>
            <img src={s.image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/40 to-transparent" />
          </div>
        ))}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-xl">
            <span className="inline-block bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest uppercase mb-6">{slides[slide].sub}</span>
            <h1 key={slide} className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up whitespace-pre-line">{slides[slide].heading}</h1>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="bg-amber-500 hover:bg-amber-400 text-white px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center gap-2 shadow-lg shadow-amber-500/30">{slides[slide].cta} <ArrowRight size={16} /></Link>
              <Link to="/shop" className="glass text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/20 transition-all duration-300">View Lookbook</Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_,i) => <button key={i} onClick={() => setSlide(i)} className={`rounded-full transition-all duration-500 ${i===slide?'bg-amber-500 w-8 h-2.5':'bg-white/50 w-2.5 h-2.5'}`} />)}
        </div>
        <div className="absolute bottom-10 right-8 hidden md:flex flex-col items-center gap-2 text-white/60 animate-float">
          <ChevronDown size={18} className="animate-bounce" />
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="bg-gray-900 text-amber-400 overflow-hidden py-3 border-y border-gray-800">
        <div className="flex whitespace-nowrap animate-marquee">
          {ticker.map((t,i) => <span key={i} className="text-xs font-semibold tracking-widest uppercase mx-6">{t}</span>)}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {feats.map(({icon:Icon,title,desc}) => (
            <div key={title} className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0 group-hover:bg-amber-500 transition-colors duration-300">
                <Icon size={18} className="text-amber-500 group-hover:text-white transition-colors duration-300" />
              </div>
              <div><p className="font-semibold text-gray-900 text-sm">{title}</p><p className="text-gray-500 text-xs">{desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section ref={catRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className={`text-center mb-12 transition-all duration-700 ${catIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
            <p className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-3">Shop By</p>
            <h2 className="font-display text-4xl font-bold text-gray-900">Explore Collections</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {cats.map((cat,i) => (
              <Link key={cat.name} to={cat.link} className={`group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-700 ${catIn?'opacity-100 translate-y-0':'opacity-0 translate-y-12'}`} style={{width: '100%', paddingBottom:'133.33%', transitionDelay:`${i*120}ms`}}>
                <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
                <div className="absolute bottom-5 inset-x-5 flex items-center justify-between">
                  <span className="text-white font-display font-semibold text-xl">{cat.name}</span>
                  <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"><ArrowRight size={14} className="text-white" /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED ── */}
      <section ref={featRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4 transition-all duration-700 ${featIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
            <div><p className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-2">Handpicked For You</p><h2 className="font-display text-4xl font-bold text-gray-900">Featured Pieces</h2></div>
            <Link to="/shop" className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-amber-600 transition-colors group">View All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((p,i) => (
              <div key={p.id} className={`transition-all duration-700 ${featIn?'opacity-100 translate-y-0':'opacity-0 translate-y-12'}`} style={{transitionDelay:`${i*100}ms`}}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNERS ── */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative rounded-2xl overflow-hidden h-72 group">
            <img src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Women" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 to-transparent" />
            <div className="absolute inset-6 flex flex-col justify-end">
              <p className="text-amber-400 text-xs font-bold tracking-widest uppercase">New Arrivals</p>
              <h3 className="font-display text-3xl font-bold text-white mt-1">Women's Edit</h3>
              <Link to="/shop?gender=Women" className="mt-4 inline-flex items-center gap-2 bg-white text-gray-900 text-xs font-bold px-4 py-2.5 rounded-lg w-fit hover:bg-amber-500 hover:text-white transition-colors">Shop Now <ArrowRight size={13} /></Link>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden h-72 group">
            <img src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Men" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-l from-gray-900/70 to-transparent" />
            <div className="absolute inset-6 flex flex-col justify-end items-end text-right">
              <p className="text-amber-400 text-xs font-bold tracking-widest uppercase">Up to 40% Off</p>
              <h3 className="font-display text-3xl font-bold text-white mt-1">Men's Sale</h3>
              <Link to="/shop?gender=Men&filter=sale" className="mt-4 inline-flex items-center gap-2 bg-white text-gray-900 text-xs font-bold px-4 py-2.5 rounded-lg w-fit hover:bg-amber-500 hover:text-white transition-colors">Shop Sale <ArrowRight size={13} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section ref={statsRef} className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[{value:'50K+',label:'Happy Customers'},{value:'200+',label:'Premium Styles'},{value:'98%',label:'Satisfaction Rate'},{value:'30-Day',label:'Return Policy'}].map((s,i) => (
            <div key={s.label} className={`transition-all duration-700 ${statsIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`} style={{transitionDelay:`${i*100}ms`}}>
              <p className="font-display text-5xl font-bold text-amber-400 mb-2">{s.value}</p>
              <p className="text-gray-400 text-sm font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section ref={testRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className={`text-center mb-14 transition-all duration-700 ${testIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
            <p className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-3">Reviews</p>
            <h2 className="font-display text-4xl font-bold text-gray-900">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r,i) => (
              <div key={r.name} onClick={() => setActiveReview(i)} className={`p-7 rounded-2xl border-2 cursor-pointer transition-all duration-500 ${testIn?'opacity-100 translate-y-0':'opacity-0 translate-y-12'} ${activeReview===i?'border-amber-400 bg-amber-50 shadow-lg':'border-gray-100 bg-gray-50'}`} style={{transitionDelay:`${i*120}ms`}}>
                <div className="flex gap-0.5 mb-4">{[...Array(r.rating)].map((_,s) => <Star key={s} size={14} className="text-amber-400 fill-amber-400" />)}</div>
                <p className="text-gray-700 text-sm leading-relaxed mb-5">"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
                  <div><p className="font-semibold text-gray-900 text-sm">{r.name}</p><p className="text-gray-500 text-xs">{r.role}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM GRID ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-3">Community</p>
            <h2 className="font-display text-4xl font-bold text-gray-900">Shop the Look</h2>
            <p className="text-gray-500 text-sm mt-2">Tag <span className="text-amber-600 font-semibold">@luxe.style</span> to be featured</p>
          </div>
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
            {igPosts.map((url,i) => (
              <div key={i} className="group relative aspect-square rounded-xl overflow-hidden">
                <img src={url} alt="Lookbook" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/20 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
