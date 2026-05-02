import React from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartItemCount, isCartOpen, setIsCartOpen, clearCart } = useCart();

  if (!isCartOpen) return null;

  const shipping = cartTotal > 100 ? 0 : 9.99;
  const total = cartTotal + shipping;

  return (
    <>
      <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
      <div className="fixed top-0 right-0 z-[80] h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <ShoppingBag size={22} className="text-gray-900" />
            <h2 className="font-bold text-xl text-gray-900">Your Bag</h2>
            {cartItemCount > 0 && <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{cartItemCount}</span>}
          </div>
          <button onClick={() => setIsCartOpen(false)} className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"><X size={20} /></button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-6">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-5">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center"><ShoppingBag size={32} className="text-gray-300" /></div>
              <div><p className="font-semibold text-gray-900 text-lg">Your bag is empty</p><p className="text-gray-500 text-sm mt-1">Add items to get started</p></div>
              <Link to="/shop" onClick={() => setIsCartOpen(false)} className="bg-amber-500 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-amber-600 transition-colors flex items-center gap-2">Shop Now <ArrowRight size={16} /></Link>
            </div>
          ) : (
            <div className="space-y-5">
              {cartItems.map((item, i) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}-${i}`} className="flex gap-4">
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <Link to={`/product/${item.id}`} onClick={() => setIsCartOpen(false)} className="font-semibold text-gray-900 text-sm leading-tight hover:text-amber-600 transition-colors line-clamp-2">{item.name}</Link>
                      <button onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)} className="p-1 text-gray-400 hover:text-rose-500 transition-colors shrink-0"><Trash2 size={15} /></button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{item.selectedColor} {item.selectedSize && `· Size ${item.selectedSize}`}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)} className="px-2.5 py-1.5 hover:bg-gray-100 transition-colors"><Minus size={13} /></button>
                        <span className="px-3 py-1.5 text-sm font-semibold min-w-[32px] text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)} className="px-2.5 py-1.5 hover:bg-gray-100 transition-colors"><Plus size={13} /></button>
                      </div>
                      <p className="font-bold text-gray-900 text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-5 space-y-4 bg-gray-50">
            <div className="flex gap-2">
              <div className="flex items-center flex-1 border border-gray-200 rounded-xl px-3 gap-2 bg-white">
                <Tag size={15} className="text-gray-400 shrink-0" />
                <input type="text" placeholder="Promo code" className="flex-1 py-2.5 text-sm outline-none bg-transparent placeholder-gray-400" />
              </div>
              <button className="px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors">Apply</button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-600"><span>Shipping</span><span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-200"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
            {cartTotal < 100 && <p className="text-xs text-center text-gray-500 bg-amber-50 rounded-lg py-2">Add <span className="font-semibold text-amber-600">${(100 - cartTotal).toFixed(2)}</span> more for free shipping!</p>}
            <Link to="/checkout" onClick={() => setIsCartOpen(false)} className="flex w-full bg-gray-900 text-white text-center py-4 rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors items-center justify-center gap-2">Proceed to Checkout <ArrowRight size={16} /></Link>
            <button onClick={clearCart} className="block w-full text-gray-500 text-center text-xs hover:text-rose-500 transition-colors">Clear all items</button>
          </div>
        )}
      </div>
    </>
  );
}
