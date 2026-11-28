import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, MessageCircle, MapPin, Clock, Trash2, CheckCircle2 } from 'lucide-react';

// ==========================================
// 1. EDIT ONLY THIS SECTION FOR EACH STORE
// ==========================================
const STORE_DATA = {
  themeColor: "bg-slate-900",
  textAccent: "text-slate-900",
  businessName: "Sri Balaji Bakers & Sweets",
  tagline: "Order Fresh Cakes, Snacks & Sweets Directly — Zero Commission",
  phone: "919963088662", // Store owner's WhatsApp number with 91
  address: "Subedari Main Road, Hanamkonda, Telangana",
  timings: "Open Daily: 8:00 AM – 10:30 PM",
  offerBadge: "Free Home Delivery Above ₹499 • Instant WhatsApp Order",
  deliveryCharge: 30,
  freeDeliveryAbove: 499,
  items: [
    { id: 1, category: "Cakes", name: "Black Forest Cake (1/2 Kg)", desc: "Fresh whipped cream with dark chocolate shavings.", price: 350 },
    { id: 2, category: "Cakes", name: "Butterscotch Cake (1 Kg)", desc: "Crunchy caramel praline & fresh vanilla sponge.", price: 650 },
    { id: 3, category: "Snacks", name: "Party Snacks Box (10 Pcs)", desc: "4 Veg Puffs, 4 Samosas & 2 Cutlets with sauce.", price: 220 },
    { id: 4, category: "Sweets", name: "Pure Ghee Kaju Katli (500g)", desc: "Premium cashew fudge made with pure cow ghee.", price: 480 },
    { id: 5, category: "Sweets", name: "Assorted Festival Sweet Box (1 Kg)", desc: "Motichur Laddu, Kalakand, Mysore Pak & Badusha.", price: 560 },
    { id: 6, category: "Bakery", name: "Osmania & Fruit Biscuits Combo", desc: "2 packs fresh baked butter biscuits.", price: 160 }
  ]
};

export default function App() {
  const [cart, setCart] = useState({});
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderType, setOrderType] = useState('Home Delivery');
  const [extraNotes, setExtraNotes] = useState('');

  const addItem = (id) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeItem = (id) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[id] > 1) updated[id] -= 1;
      else delete updated[id];
      return updated;
    });
  };

  const clearCart = () => setCart({});

  // Calculate Totals
  const cartItems = STORE_DATA.items.filter((item) => cart[item.id] > 0);
  const itemTotal = cartItems.reduce((sum, item) => sum + item.price * cart[item.id], 0);
  const deliveryFee =
    orderType === 'Store Pickup' || itemTotal === 0 || itemTotal >= STORE_DATA.freeDeliveryAbove
      ? 0
      : STORE_DATA.deliveryCharge;
  const grandTotal = itemTotal + deliveryFee;
  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const handleWhatsAppOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0 && !extraNotes.trim()) {
      alert('Please select at least 1 item or write your order list.');
      return;
    }

    const orderLines = cartItems
      .map((item, i) => `${i + 1}. ${item.name} x ${cart[item.id]} = ₹${item.price * cart[item.id]}`)
      .join('%0A');

    const message =
      `*NEW ORDER — ${STORE_DATA.businessName}*%0A` +
      `--------------------------------%0A` +
      `*Customer:* ${customerName}%0A` +
      `*Phone:* ${customerPhone}%0A` +
      `*Order Type:* ${orderType}%0A` +
      (orderType === 'Home Delivery' ? `*Address:* ${deliveryAddress}%0A` : '') +
      `--------------------------------%0A` +
      `*ITEMS ORDERED:*%0A` +
      (orderLines ? `${orderLines}%0A` : '') +
      (extraNotes.trim() ? `*Extra Items / Cake Message:* ${extraNotes}%0A` : '') +
      `--------------------------------%0A` +
      `Item Total: ₹${itemTotal}%0A` +
      `Delivery Fee: ₹${deliveryFee}%0A` +
      `*GRAND TOTAL: ₹${grandTotal}*%0A` +
      `--------------------------------%0A` +
      `Please confirm my order!`;

    window.open(`https://wa.me{STORE_DATA.phone}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-16">
      {/* Top Offer Bar */}
      <div className={`${STORE_DATA.themeColor} text-white text-center py-2 px-4 text-xs md:text-sm font-medium`}>
        {STORE_DATA.offerBadge}
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-lg md:text-2xl font-extrabold tracking-tight">{STORE_DATA.businessName}</h1>
            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
              <MapPin size={13} /> {STORE_DATA.address}
            </p>
          </div>
          <a
            href="#checkout"
            className={`${STORE_DATA.themeColor} text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2`}
          >
            <ShoppingBag size={17} />
            <span>Cart ({totalCount})</span>
            {grandTotal > 0 && <span>• ₹{grandTotal}</span>}
          </a>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="max-w-5xl mx-auto px-4 pt-8 pb-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-slate-100 rounded-md">
              Direct Store Ordering
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-2">{STORE_DATA.tagline}</h2>
            <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-2">
              <Clock size={15} /> {STORE_DATA.timings}
            </p>
          </div>
          <a
            href={`https://wa.me{STORE_DATA.phone}`}
            target="_blank"
            rel="noreferrer"
            className="border border-slate-300 px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-slate-100 shrink-0"
          >
            <MessageCircle size={18} /> Chat with Store
          </a>
        </div>
      </section>

      {/* Main Content: Menu / Product List + Cart Checkout */}
      <main className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-8 items-start">
        {/* Left 2 Columns: Product / Menu Cards */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold">Select Items to Order</h3>
            {totalCount > 0 && (
              <button onClick={clearCart} className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1">
                <Trash2 size={14} /> Clear Cart
              </button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {STORE_DATA.items.map((item) => {
              const qty = cart[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between hover:border-slate-400 transition"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-base mt-0.5">{item.name}</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-100">
                    <span className="font-extrabold text-base">₹{item.price}</span>

                    {qty === 0 ? (
                      <button
                        onClick={() => addItem(item.id)}
                        className={`${STORE_DATA.themeColor} text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:opacity-90`}
                      >
                        + ADD
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 border border-slate-900 rounded-lg px-2 py-1">
                        <button onClick={() => removeItem(item.id)} className="p-0.5 hover:bg-slate-100 rounded">
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-bold min-w-[18px] text-center">{qty}</span>
                        <button onClick={() => addItem(item.id)} className="p-0.5 hover:bg-slate-100 rounded">
                          <Plus size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Live Order Summary & WhatsApp Checkout */}
        <div id="checkout" className="bg-white border border-slate-200 rounded-2xl p-5 sticky top-20 shadow-sm">
          <h3 className="font-bold text-lg border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
            <ShoppingBag size={18} /> Your Order Summary
          </h3>

          {cartItems.length === 0 ? (
            <p className="text-xs text-slate-500 mb-4 bg-slate-50 p-3 rounded-lg">
              Add items from the menu or type a custom grocery/cake list below.
            </p>
          ) : (
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-slate-700">
                    {item.name} <span className="font-bold">× {cart[item.id]}</span>
                  </span>
                  <span className="font-semibold">₹{item.price * cart[item.id]}</span>
                </div>
              ))}
            </div>
          )}

          {/* Bill Breakdown */}
          <div className="border-t border-b border-slate-100 py-3 mb-4 space-y-1 text-sm">
            <div className="flex justify-between text-slate-500">
              <span>Item Total</span>
              <span>₹{itemTotal}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between font-extrabold text-base pt-1">
              <span>Total Payable</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>

          {/* Customer Details Form */}
          <form onSubmit={handleWhatsAppOrder} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {['Home Delivery', 'Store Pickup'].map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => setOrderType(type)}
                  className={`py-2 text-xs font-bold rounded-lg border ${
                    orderType === type
                      ? `${STORE_DATA.themeColor} text-white border-slate-900`
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <input
              type="text"
              required
              placeholder="Your Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
            />

            <input
              type="tel"
              required
              placeholder="Mobile Number"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
            />

            {orderType === 'Home Delivery' && (
              <input
                type="text"
                required
                placeholder="House No, Street / Colony (e.g. Subedari)"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
              />
            )}

            <textarea
              rows="2"
              placeholder="Optional: Name on cake / Extra grocery list..."
              value={extraNotes}
              onChange={(e) => setExtraNotes(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
            />

            <button
              type="submit"
              className={`w-full ${STORE_DATA.themeColor} text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition`}
            >
              <CheckCircle2 size={18} /> Place Order on WhatsApp
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
