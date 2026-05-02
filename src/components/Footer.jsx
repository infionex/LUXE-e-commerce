import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Youtube, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

const footerLinks = {
  Shop: [{ label: "New Arrivals", href: "/shop?filter=new" }, { label: "Men's", href: "/shop?gender=Men" }, { label: "Women's", href: "/shop?gender=Women" }, { label: "Sale", href: "/shop?filter=sale" }],
  Help: [{ label: "FAQ", href: "#" }, { label: "Shipping & Returns", href: "#" }, { label: "Size Guide", href: "#" }, { label: "Track Order", href: "#" }],
  Company: [{ label: "About LUXE", href: "#" }, { label: "Sustainability", href: "#" }, { label: "Careers", href: "#" }, { label: "Press", href: "#" }],
};

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* Newsletter */}
      <div className="bg-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-gray-900 font-bold text-2xl font-display">Join the LUXE Club</h3>
            <p className="text-gray-900/70 text-sm mt-1">Get 15% off your first order + early access to new drops.</p>
          </div>
          <form className="flex w-full max-w-md gap-2" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Enter your email..." className="flex-1 px-4 py-3 rounded-xl bg-white text-gray-900 placeholder-gray-500 text-sm outline-none focus:ring-2 focus:ring-gray-900" />
            <button type="submit" className="px-5 py-3 bg-gray-900 text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors flex items-center gap-2 whitespace-nowrap">Subscribe <ArrowRight size={16} /></button>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link to="/" className="text-white font-bold text-3xl tracking-tight">LUXE<span className="text-amber-500">.</span></Link>
            <p className="mt-4 text-sm leading-relaxed max-w-xs">Premium clothing for the modern individual. Curated styles that blend contemporary design with timeless quality.</p>
            <div className="mt-6 space-y-3 text-sm">
              <span className="flex items-center gap-3"><Mail size={15} className="text-amber-500 shrink-0" /> hello@luxe.com</span>
              <span className="flex items-center gap-3"><Phone size={15} className="text-amber-500 shrink-0" /> +1 (800) 555-LUXE</span>
              <span className="flex items-center gap-3"><MapPin size={15} className="text-amber-500 shrink-0" /> 123 Fashion Ave, New York</span>
            </div>
            <div className="mt-8 flex items-center gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-amber-500 hover:text-gray-900 text-gray-400 transition-all duration-200"><Icon size={16} /></a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">{title}</h4>
              <ul className="space-y-3">
                {links.map(l => <li key={l.label}><Link to={l.href} className="text-sm hover:text-amber-400 transition-colors">{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} LUXE. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map(t => <a key={t} href="#" className="hover:text-amber-400 transition-colors">{t}</a>)}
          </div>
          <div className="flex gap-2">
            {['VISA', 'MC', 'AMEX', 'PAYPAL'].map(c => <span key={c} className="bg-gray-800 rounded px-2 py-1 text-[10px] font-bold text-gray-300">{c}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
