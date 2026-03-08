import { useState, useEffect } from 'react'
import { FaTimes, FaTrash, FaMinus, FaPlus, FaShoppingCart, FaWhatsapp } from 'react-icons/fa'
import { placeOrder } from '../firebase/orders'
import {
    removeFromCartFirestore,
    updateCartItemQuantityFirestore,
    clearCartFirestore
} from '../firebase/cart'

function OrderModal({ isOpen, onClose, cart, setCart, total, user, profile }) {
    const [orderType, setOrderType] = useState('pickup')
    const [step, setStep] = useState(1) // 1: Cart, 2: Checkout Info, 3: Success
    const [loading, setLoading] = useState(false)
    const [customerInfo, setCustomerInfo] = useState({
        name: '',
        phone: '',
        address: ''
    })
    const [orderError, setOrderError] = useState(null)

    // Reset state and pre-fill info when modal opens
    useEffect(() => {
        if (isOpen) {
            setStep(1)
            setOrderType('pickup')
            setOrderError(null)

            // Pre-fill from user profile
            if (user) {
                setCustomerInfo({
                    name: profile?.name || profile?.displayName || user.displayName || '',
                    phone: profile?.phone || '',
                    address: profile?.address || ''
                })
            } else {
                setCustomerInfo({ name: '', phone: '', address: '' })
            }
        }
    }, [isOpen, user, profile])

    if (!isOpen) return null

    const subtotal = total
    const deliveryFee = orderType === 'delivery' ? 5.00 : 0.00
    const finalTotal = (parseFloat(subtotal) + deliveryFee).toFixed(2)

    const handleSubmitOrder = async (e) => {
        if (e) e.preventDefault()
        if (cart.length === 0) {
            setOrderError('Your cart is empty!')
            return
        }

        setLoading(true)
        setOrderError(null)

        const localizedItems = cart.map(item => ({
            name: item.name || 'Smash Item',
            price: item.price || '$0.00',
            quantity: item.quantity || 1,
            category: item.category || 'General'
        }))

        const orderData = {
            userId: user?.uid || null,
            customerName: customerInfo.name || 'Guest',
            phone: customerInfo.phone || 'N/A',
            address: orderType === 'delivery' ? customerInfo.address : 'Pickup',
            type: orderType,
            items: localizedItems,
            total: `$${finalTotal}`,
            status: 'pending'
        }

        console.log("📝 Preparing to place order:", orderData);

        try {
            // Add a timeout to prevent indefinite hanging (15 seconds)
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('TIMEOUT')), 15000)
            );

            console.log("⏱️ Sending to Firestore...");
            const result = await Promise.race([
                placeOrder(orderData),
                timeoutPromise
            ]);

            console.log("✅ Firestore Result:", result);

            if (result && !result.error) {
                setStep(3);
                if (user) {
                    await clearCartFirestore(user.uid);
                } else {
                    setCart([]); // Clear local cart for guest
                }
            } else {
                const errorMsg = result?.error || "Unknown Firestore Error";
                console.error("❌ Order Submission Error:", errorMsg);

                if (errorMsg.includes('permission-denied')) {
                    setOrderError('Permission Denied. Please try ordering via WhatsApp!');
                } else {
                    setOrderError('Order failed: ' + errorMsg);
                }
            }
        } catch (err) {
            console.error("🚨 Unexpected Order Error:", err);
            if (err.message === 'TIMEOUT') {
                setOrderError('Service is currently slow. You can continue waiting or use WhatsApp!');
            } else {
                setOrderError('An unexpected error occurred. WhatsApp is available below!');
            }
        } finally {
            console.log("🏁 Execution finished.");
            setLoading(false);
        }
    }

    const handleWhatsAppRedirect = () => {
        const phone = '923000000000'
        const itemsList = cart.map(item => `• ${item.name} x${item.quantity}`).join('%0A')
        const text = encodeURIComponent(`Hi! I'd like to confirm my order #${new Date().getTime().toString().slice(-6)}%0A%0AItems:%0A${itemsList}%0A%0ATotal: $${finalTotal}%0A%0AType: ${orderType}`)
        window.open(`https://wa.me/${phone}?text=${text}`, '_blank')
    }

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose()
    }

    const removeFromCart = async (cartId) => {
        if (user) {
            await removeFromCartFirestore(user.uid, cartId);
        } else {
            setCart(cart.filter(item => (item.cartId || item.id) !== cartId))
        }
    }

    const updateQuantity = async (cartId, delta) => {
        if (user) {
            await updateCartItemQuantityFirestore(user.uid, cartId, delta);
        } else {
            setCart(cart.map(item => {
                if ((item.cartId || item.id) === cartId) {
                    const newQty = Math.max(1, (item.quantity || 1) + delta)
                    return { ...item, quantity: newQty }
                }
                return item
            }))
        }
    }

    return (
        <div
            className={`fixed inset-0 z-[120] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
                onClick={onClose}
            ></div>

            {/* Side Drawer */}
            <div className={`absolute inset-y-0 right-0 w-full max-w-md bg-bg-card border-l border-white/10 shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>

                {/* Header */}
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-accent-orange/20 rounded-xl flex items-center justify-center text-accent-orange text-xl">
                            <FaShoppingCart />
                        </div>
                        <h2 className="text-xl font-black text-white uppercase tracking-wider">Shopping Cart <span className="text-accent-orange text-sm">({cart.length})</span></h2>
                    </div>
                    <button onClick={onClose} className="text-text-muted hover:text-white text-2xl w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-all">
                        <FaTimes size={20} />
                    </button>
                </div>

                {step === 1 && (
                    <div className="flex flex-col flex-grow overflow-hidden">
                        {/* Cart Items */}
                        <div className="flex-grow overflow-y-auto p-6 space-y-4">
                            {cart.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                                    <FaShoppingCart size={64} className="mb-6 opacity-10 text-accent-orange" />
                                    <p className="text-text-muted text-lg font-medium">Your cart is feeling light...</p>
                                    <button
                                        onClick={onClose}
                                        className="text-accent-orange font-black mt-6 hover:underline uppercase tracking-widest text-sm"
                                    >
                                        Start Your Smash Feast
                                    </button>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className="bg-white/5 rounded-2xl p-4 border border-white/5 flex items-center gap-4 group">
                                        <div className="w-20 h-20 bg-black/30 rounded-xl flex items-center justify-center p-2 shrink-0 overflow-hidden">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="text-white font-bold leading-tight">{item.name}</h4>
                                                    <p className="text-xs text-text-muted uppercase tracking-widest">{item.category}</p>

                                                    {/* Toppings Display */}
                                                    {item.selectedToppings && item.selectedToppings.length > 0 && (
                                                        <div className="flex flex-wrap gap-1 mt-2">
                                                            {item.selectedToppings.map(topping => (
                                                                <span key={topping.id} className="text-[9px] bg-accent-orange/10 text-accent-orange px-1.5 py-0.5 rounded-full font-black uppercase tracking-tighter border border-accent-orange/20">
                                                                    + {topping.name}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.cartId || item.id)}
                                                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-500/10 text-accent-red hover:bg-accent-red hover:text-white transition-all duration-300 group/remove"
                                                    title="Remove Item"
                                                >
                                                    <span className="text-lg group-hover/remove:scale-110">🗑️</span>
                                                </button>
                                            </div>
                                            <div className="flex justify-between items-center mt-3">
                                                <div className="flex items-center bg-black/20 rounded-lg p-1 border border-white/5">
                                                    <button
                                                        onClick={() => updateQuantity(item.cartId || item.id, -1)}
                                                        className="w-8 h-8 flex items-center justify-center text-white hover:text-accent-orange transition-colors disabled:opacity-30"
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <FaMinus size={10} />
                                                    </button>
                                                    <span className="w-8 text-center text-sm font-black text-white">{item.quantity || 1}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.cartId || item.id, 1)}
                                                        className="w-8 h-8 flex items-center justify-center text-white hover:text-accent-orange transition-colors"
                                                    >
                                                        <FaPlus size={10} />
                                                    </button>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-black text-accent-yellow text-lg">
                                                        ${(() => {
                                                            const p = typeof item.price === 'string'
                                                                ? (parseFloat(item.price.replace('$', '')) || 0)
                                                                : (item.price || 0);
                                                            return p.toFixed(2);
                                                        })()}
                                                    </p>
                                                    {item.quantity > 1 && (
                                                        <p className="text-[10px] text-accent-yellow/60 font-medium">
                                                            ${(() => {
                                                                const p = typeof item.price === 'string'
                                                                    ? (parseFloat(item.price.replace('$', '')) || 0)
                                                                    : (item.price || 0);
                                                                return (p * (item.quantity || 1)).toFixed(2);
                                                            })()} total
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Summary Block */}
                        {cart.length > 0 && (
                            <div className="p-6 md:p-8 bg-white/[0.03] border-t border-white/5 space-y-4 md:space-y-6">
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center text-text-muted">
                                        <span>Subtotal</span>
                                        <span className="text-white font-bold">${subtotal}</span>
                                    </div>
                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                        <div className="flex items-center gap-2">
                                            <span className="text-text-muted">Type:</span>
                                            <div className="flex bg-black/30 rounded-full p-1 border border-white/5">
                                                <button onClick={() => setOrderType('pickup')} className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${orderType === 'pickup' ? 'bg-accent-orange text-white' : 'text-text-muted hover:text-white'}`}>Pickup</button>
                                                <button onClick={() => setOrderType('delivery')} className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${orderType === 'delivery' ? 'bg-accent-orange text-white' : 'text-text-muted hover:text-white'}`}>Delivery</button>
                                            </div>
                                        </div>
                                        {orderType === 'delivery' && <span className="text-accent-orange font-bold text-xs">+$5.00 Fee</span>}
                                    </div>
                                    <div className="flex justify-between items-center pt-3 border-t border-white/5">
                                        <span className="text-lg font-bold text-white">Total</span>
                                        <span className="text-2xl md:text-3xl font-black text-accent-yellow drop-shadow-[0_0_10px_rgba(255,193,7,0.3)]">${finalTotal}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setStep(2)}
                                    className="btn w-full py-4 md:py-5 text-lg md:text-xl font-black tracking-wider rounded-2xl flex items-center justify-center gap-3 bg-gradient-to-r from-accent-orange to-accent-yellow text-white border-none shadow-xl shadow-accent-orange/20 active:scale-95 transition-all hover:scale-[1.02]"
                                >
                                    <span>Checkout Now</span>
                                    <span className="text-xl md:text-2xl animate-wiggle">🚀</span>
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {step === 2 && (
                    <form onSubmit={handleSubmitOrder} className="p-8 flex flex-col flex-grow overflow-hidden">
                        <button onClick={() => setStep(1)} className="text-text-muted hover:text-white flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-6 transition-colors">
                            ← Back to Cart
                        </button>

                        <h2 className="text-3xl font-black mb-2 text-white">Final <span className="text-accent-orange">Step</span></h2>
                        <p className="text-text-muted mb-8 tracking-wide">Tell us where to send your smash feast!</p>

                        <div className="space-y-5 overflow-y-auto pr-2 mb-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-orange ml-1">Your Full Name</label>
                                <input
                                    type="text" required
                                    placeholder="Enter your name"
                                    value={customerInfo.name}
                                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-orange transition-all placeholder:text-text-muted/30 text-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-orange ml-1">Phone Number</label>
                                <input
                                    type="tel" required
                                    placeholder="+1 (555) 000-0000"
                                    value={customerInfo.phone}
                                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-orange transition-all placeholder:text-text-muted/30 text-white"
                                />
                            </div>
                            {orderType === 'delivery' && (
                                <div className="space-y-2 animate-fade-in">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-orange ml-1">Delivery Address</label>
                                    <textarea
                                        required
                                        placeholder="Flat #, Street, Area..."
                                        value={customerInfo.address}
                                        onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-orange transition-all placeholder:text-text-muted/30 h-24 resize-none text-white"
                                    />
                                </div>
                            )}
                        </div>

                        {orderError && (
                            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl animate-shake">
                                <p className="text-accent-red text-sm font-bold flex items-center gap-2">
                                    <span>⚠️</span> {orderError}
                                </p>
                                <button
                                    type="button"
                                    onClick={handleWhatsAppRedirect}
                                    className="mt-3 w-full py-2 bg-[#25D366] text-white text-xs font-black rounded-xl flex items-center justify-center gap-2 hover:bg-[#128C7E] transition-all"
                                >
                                    <FaWhatsapp size={14} />
                                    ORDER VIA WHATSAPP INSTEAD
                                </button>
                            </div>
                        )}

                        <div className="mt-auto pt-6 border-t border-white/5 flex flex-col gap-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn btn-primary w-full py-5 text-xl font-black rounded-2xl shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {loading ? (
                                    <div className="flex items-center gap-3">
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Sprinting to Kitchen...</span>
                                    </div>
                                ) : (
                                    <>
                                        <span>Confirm Smash Order</span>
                                        <span className="text-2xl">🍔</span>
                                    </>
                                )}
                            </button>
                            {!loading && !orderError && (
                                <button
                                    type="button"
                                    onClick={handleWhatsAppRedirect}
                                    className="w-full py-3 text-text-muted hover:text-[#25D366] text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                                >
                                    <FaWhatsapp size={16} />
                                    Or order via WhatsApp
                                </button>
                            )}
                        </div>
                    </form>
                )}

                {step === 3 && (
                    <div className="p-12 text-center">
                        <div className="w-24 h-24 bg-green-500/10 border border-green-500/20 text-green-500 rounded-full flex items-center justify-center text-5xl mx-auto mb-8 animate-bounce-slow">
                            ✓
                        </div>
                        <h2 className="text-4xl font-black mb-4 text-white">Order <span className="text-green-500">Received!</span></h2>
                        <p className="text-text-muted mb-10 text-lg leading-relaxed max-w-sm mx-auto">
                            Your feast is being prepped. Confirm on WhatsApp for VIP preparation tracking!
                        </p>

                        <div className="space-y-4">
                            <button
                                onClick={handleWhatsAppRedirect}
                                className="btn btn-primary w-full bg-gradient-to-r from-[#25D366] to-[#128C7E] border-none py-5 text-xl font-black text-white rounded-2xl flex items-center justify-center gap-3 shadow-green-500/20 active:scale-95 transition-all"
                            >
                                <FaWhatsapp size={24} />
                                <span>Confirm on WhatsApp</span>
                            </button>
                            <button
                                onClick={onClose}
                                className="w-full py-4 text-text-muted font-bold hover:text-white transition-colors"
                            >
                                Back to Menu
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div >
    )
}

export default OrderModal
