import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ChevronRight, CreditCard, Truck, Check, ArrowLeft, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';

const steps = ['Cart', 'Shipping', 'Payment', 'Confirmation'];

function StepBar({ current }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((step,i) => (
        <React.Fragment key={step}>
          <div className="flex flex-col items-center">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${i<current?'bg-amber-500 text-white':i===current?'bg-gray-900 text-white':'bg-gray-100 text-gray-400'}`}>
              {i < current ? <Check size={16} /> : i+1}
            </div>
            <span className={`text-[11px] font-semibold mt-1 hidden sm:block ${i<=current?'text-gray-700':'text-gray-400'}`}>{step}</span>
          </div>
          {i < steps.length-1 && <div className={`flex-1 h-0.5 mx-2 mb-5 max-w-[60px] transition-colors ${i<current?'bg-amber-500':'bg-gray-200'}`} />}
        </React.Fragment>
      ))}
    </div>
  );
}

function Field({ label, id, value, onChange, error, type='text', placeholder='' }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
      <input id={id} type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${error?'border-rose-400 bg-rose-50 focus:ring-2 focus:ring-rose-200':'border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-100'}`} />
      {error && <p className="text-xs text-rose-500 mt-1">{error}</p>}
    </div>
  );
}

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ email:'', firstName:'', lastName:'', address:'', city:'', zip:'', country:'United States', state:'', cardNumber:'', cardName:'', expiry:'', cvv:'' });
  const set = (k,v) => setForm(f => ({...f,[k]:v}));

  const shipping = cartTotal > 100 ? 0 : 9.99;
  const tax = +(cartTotal * 0.08).toFixed(2);
  const total = +(cartTotal + shipping + tax).toFixed(2);

  const validate = (s) => {
    const e = {};
    if (s===1) { if(!form.email) e.email='Required'; if(!form.firstName) e.firstName='Required'; if(!form.lastName) e.lastName='Required'; if(!form.address) e.address='Required'; if(!form.city) e.city='Required'; if(!form.zip) e.zip='Required'; }
    if (s===2) { if(!form.cardNumber||form.cardNumber.replace(/\s/g,'').length<16) e.cardNumber='Enter valid 16-digit number'; if(!form.cardName) e.cardName='Required'; if(!form.expiry) e.expiry='Required'; if(!form.cvv||form.cvv.length<3) e.cvv='Invalid CVV'; }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if(validate(step)) setStep(s=>s+1); };
  const back = () => { setStep(s=>s-1); setErrors({}); };
  const place = () => { if(!validate(2)) return; clearCart(); setStep(3); };

  const fmtCard = v => v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();
  const fmtExp = v => { const d=v.replace(/\D/g,'').slice(0,4); return d.length>2?`${d.slice(0,2)}/${d.slice(2)}`:d; };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/" className="font-bold text-2xl tracking-tight text-gray-900">LUXE<span className="text-amber-500">.</span></Link>
          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium"><Lock size={14} className="text-emerald-500" /> Secure Checkout</div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <StepBar current={step} />

        {step === 3 ? (
          <div className="max-w-md mx-auto text-center py-12">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"><Check size={36} className="text-emerald-500" /></div>
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-3">Order Placed!</h2>
            <p className="text-gray-500 mb-2">Thank you for shopping with LUXE.</p>
            <p className="text-gray-500 text-sm mb-8">A confirmation email has been sent to <span className="font-semibold text-gray-900">{form.email||'your email'}</span>.</p>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8 text-left space-y-3">
              <div className="flex justify-between text-sm"><span className="text-gray-500">Order Total</span><span className="font-bold text-gray-900">${total.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-500">Estimated Delivery</span><span className="font-semibold text-gray-700">3–5 Business Days</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-500">Ship To</span><span className="font-semibold text-gray-700">{form.city||'Your Address'}</span></div>
            </div>
            <Link to="/shop" className="block w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-amber-500 transition-colors">Continue Shopping</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Step 0: Cart */}
                {step===0 && (
                  <div className="p-6">
                    <h2 className="font-display text-xl font-bold text-gray-900 mb-6 flex items-center gap-2"><ShoppingBag size={20} /> Review Your Bag</h2>
                    {cartItems.length === 0 ? (
                      <div className="text-center py-12">
                        <ShoppingBag size={40} className="text-gray-200 mx-auto mb-3" />
                        <p className="text-gray-500 mb-4">Your bag is empty</p>
                        <Link to="/shop" className="text-amber-600 font-semibold hover:text-amber-700">Continue Shopping →</Link>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {cartItems.map((item,i) => (
                          <div key={i} className="flex gap-4 items-center p-3 rounded-xl hover:bg-gray-50 transition-colors">
                            <img src={item.image} alt={item.name} className="w-16 h-20 rounded-lg object-cover shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-gray-900 text-sm truncate">{item.name}</p>
                              <p className="text-gray-500 text-xs mt-0.5">{item.selectedColor} {item.selectedSize&&`· Size ${item.selectedSize}`} · Qty {item.quantity}</p>
                            </div>
                            <span className="font-bold text-gray-900 text-sm shrink-0">${(item.price*item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Step 1: Shipping */}
                {step===1 && (
                  <div className="p-6">
                    <h2 className="font-display text-xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Truck size={20} /> Shipping Information</h2>
                    <div className="space-y-4">
                      <Field label="Email Address" id="email" value={form.email} onChange={v=>set('email',v)} error={errors.email} type="email" placeholder="you@example.com" />
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="First Name" id="fn" value={form.firstName} onChange={v=>set('firstName',v)} error={errors.firstName} />
                        <Field label="Last Name" id="ln" value={form.lastName} onChange={v=>set('lastName',v)} error={errors.lastName} />
                      </div>
                      <Field label="Street Address" id="addr" value={form.address} onChange={v=>set('address',v)} error={errors.address} placeholder="123 Main St" />
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="City" id="city" value={form.city} onChange={v=>set('city',v)} error={errors.city} />
                        <Field label="ZIP Code" id="zip" value={form.zip} onChange={v=>set('zip',v)} error={errors.zip} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Country</label>
                          <select value={form.country} onChange={e=>set('country',e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-amber-500">
                            {['United States','Canada','United Kingdom','Australia','Germany','France'].map(c=><option key={c}>{c}</option>)}
                          </select>
                        </div>
                        <Field label="State / Province" id="state" value={form.state} onChange={v=>set('state',v)} />
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4 flex items-start gap-3">
                        <Truck size={18} className="text-blue-500 shrink-0 mt-0.5" />
                        <div><p className="text-sm font-semibold text-blue-900">Standard Shipping — {cartTotal>100?'FREE':'$9.99'}</p><p className="text-xs text-blue-600 mt-0.5">Estimated delivery: 3–5 business days</p></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Payment */}
                {step===2 && (
                  <div className="p-6">
                    <h2 className="font-display text-xl font-bold text-gray-900 mb-6 flex items-center gap-2"><CreditCard size={20} /> Payment Details</h2>
                    <div className="space-y-4">
                      <div className="flex gap-2 mb-1">{['VISA','MC','AMEX','PAYPAL'].map(c=><span key={c} className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2.5 py-1.5 rounded-md">{c}</span>)}</div>
                      <Field label="Card Number" id="cn" value={form.cardNumber} onChange={v=>set('cardNumber',fmtCard(v))} error={errors.cardNumber} placeholder="1234 5678 9012 3456" />
                      <Field label="Name on Card" id="cname" value={form.cardName} onChange={v=>set('cardName',v)} error={errors.cardName} placeholder="Full Name" />
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Expiry (MM/YY)" id="exp" value={form.expiry} onChange={v=>set('expiry',fmtExp(v))} error={errors.expiry} placeholder="MM/YY" />
                        <Field label="CVV" id="cvv" value={form.cvv} onChange={v=>set('cvv',v.replace(/\D/g,'').slice(0,4))} error={errors.cvv} placeholder="123" type="password" />
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500 pt-1"><Lock size={13} className="text-emerald-500" /> Your payment info is encrypted and secure.</div>
                    </div>
                  </div>
                )}

                {/* Nav Buttons */}
                <div className="px-6 pb-6 pt-5 border-t border-gray-50 flex items-center justify-between gap-4">
                  {step>0
                    ? <button onClick={back} className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors"><ArrowLeft size={16}/> Back</button>
                    : <Link to="/shop" className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors"><ArrowLeft size={16}/> Continue Shopping</Link>
                  }
                  {step < 2
                    ? <button onClick={next} disabled={step===0&&cartItems.length===0} className="px-8 py-3.5 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-amber-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2">Continue <ChevronRight size={16}/></button>
                    : <button onClick={place} className="px-8 py-3.5 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-colors flex items-center gap-2"><Lock size={16}/> Place Order ${total.toFixed(2)}</button>
                  }
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
                <h3 className="font-display text-lg font-bold text-gray-900 mb-5">Order Summary</h3>
                <div className="space-y-3 max-h-64 overflow-y-auto scrollbar-thin mb-5">
                  {cartItems.map((item,i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="relative shrink-0">
                        <img src={item.image} alt={item.name} className="w-12 h-14 rounded-lg object-cover" />
                        <span className="absolute -top-1.5 -right-1.5 bg-gray-700 text-white text-[9px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-0.5">{item.quantity}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-900 truncate">{item.name}</p>
                        <p className="text-[11px] text-gray-500">{item.selectedSize} · {item.selectedColor}</p>
                      </div>
                      <span className="text-xs font-bold text-gray-900 shrink-0">${(item.price*item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                  <div className="flex justify-between text-gray-600"><span>Shipping</span><span className={shipping===0?'text-green-600 font-medium':''}>{shipping===0?'FREE':`$${shipping.toFixed(2)}`}</span></div>
                  <div className="flex justify-between text-gray-600"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                  <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-100"><span>Total</span><span>${total.toFixed(2)}</span></div>
                </div>
                {cartTotal < 100 && <p className="mt-4 text-xs text-center text-gray-500 bg-amber-50 rounded-lg py-2">Add <span className="font-bold text-amber-600">${(100-cartTotal).toFixed(2)}</span> more for free shipping!</p>}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
