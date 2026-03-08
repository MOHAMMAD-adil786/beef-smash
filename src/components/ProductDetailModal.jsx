import { useState } from 'react'
import { FaStar, FaShoppingCart, FaTimes, FaPlus, FaMinus } from 'react-icons/fa'

function ProductDetailModal({ item, isOpen, onClose, onAddToCart }) {
    const [quantity, setQuantity] = useState(1)
    const [selectedToppings, setSelectedToppings] = useState([])

    if (!isOpen || !item) return null

    const toppingsOptions = [
        { id: 'cheese', name: 'Extra Cheese', price: 1.00, icon: '🧀' },
        { id: 'patty', name: 'Extra Beef Patty', price: 3.50, icon: '🥩' },
        { id: 'bacon', name: 'Turkey Bacon', price: 2.50, icon: '🥓' },
        { id: 'jalapenos', name: 'Jalapenos', price: 0.50, icon: '🌶️' },
        { id: 'sauce', name: 'Spicy Sauce', price: 0.50, icon: '🔥' },
        { id: 'onions', name: 'Caramelized Onions', price: 0.75, icon: '🧅' }
    ]

    // Mocking some data for the premium feel as requested
    const rating = 4.7
    const reviewsCount = 500
    const priceValue = typeof item.price === 'string'
        ? (parseFloat(item.price.replace('$', '')) || 0)
        : (item.price || 0)
    const originalPrice = (priceValue / 0.8).toFixed(2)
    const discount = "-20%"

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose()
    }

    const handleAddToCart = () => {
        const basePrice = typeof item.price === 'string'
            ? (parseFloat(item.price.replace('$', '')) || 0)
            : (item.price || 0)
        const toppingsPrice = selectedToppings.reduce((total, topping) => total + topping.price, 0)
        const finalItemPrice = (basePrice + toppingsPrice).toFixed(2)

        onAddToCart && onAddToCart({
            ...item,
            quantity,
            selectedToppings,
            price: `$${finalItemPrice}`,
            basePrice: item.price
        })
        onClose()
    }

    const toggleTopping = (topping) => {
        if (selectedToppings.find(t => t.id === topping.id)) {
            setSelectedToppings(selectedToppings.filter(t => t.id !== topping.id))
        } else {
            setSelectedToppings([...selectedToppings, topping])
        }
    }

    return (
        <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 backdrop-blur-md p-0 sm:p-4 md:p-8 animate-fade-in"
            onClick={handleBackdropClick}
        >
            <div className="bg-bg-card border-0 sm:border border-white/10 rounded-none sm:rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl relative animate-fade-in-up flex flex-col md:flex-row h-full sm:h-auto sm:max-h-[90vh]">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-accent-orange transition-all duration-300"
                >
                    <FaTimes />
                </button>

                {/* Left: Image Section */}
                <div className="md:w-1/2 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center p-8 md:p-12 relative overflow-hidden flex-shrink-0">
                    <div className="absolute inset-0 bg-accent-orange/10 blur-[120px] rounded-full scale-150"></div>
                    <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-auto object-contain drop-shadow-[0_35px_35px_rgba(255,107,53,0.3)] transform transition-transform duration-700 hover:scale-110 relative z-10"
                    />
                </div>

                {/* Right: Info Section */}
                <div className="md:w-1/2 p-6 md:p-10 overflow-y-auto custom-scrollbar">
                    <div className="space-y-6">
                        <div className="flex flex-col gap-2">
                            <span className="text-accent-orange font-bold uppercase tracking-[0.2em] text-xs md:text-sm">{item.category}</span>
                            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">{item.name}</h2>
                        </div>

                        {/* Ratings */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded-lg border border-white/10">
                                <span className="text-gray-800 font-bold mr-2 text-white">{rating}</span>
                                <div className="flex items-center text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            className={i < Math.round(rating) ? "text-accent-yellow" : "text-gray-600"}
                                        />
                                    ))}
                                </div>
                            </div>
                            <span className="text-text-muted text-sm border-l border-white/10 pl-4">{reviewsCount} Ratings</span>
                        </div>

                        {/* Price Section */}
                        <div className="flex items-center gap-4 py-2">
                            <span className="text-4xl font-black text-accent-orange">{item.price}</span>
                            <div className="flex flex-col">
                                <span className="text-text-muted line-through text-lg">${originalPrice}</span>
                                <span className="text-accent-red font-bold text-sm bg-accent-red/10 px-2 py-0.5 rounded">{discount}</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-white text-lg font-bold border-b border-white/5 pb-2">Product Description</h4>
                            <p className="text-text-muted leading-relaxed">
                                {item.description || "Great outerwear jackets suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, or other outdoors. A warm hearted choice made for durability and a great fit for casual fashion wear and diehard fans."}
                            </p>
                        </div>

                        {/* Customization Section */}
                        <div className="space-y-4 pt-4">
                            <h4 className="text-white text-lg font-bold border-b border-white/5 pb-2">Extra Toppings</h4>
                            <div className="grid grid-cols-1 gap-3">
                                {toppingsOptions.map(topping => (
                                    <label
                                        key={topping.id}
                                        className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all cursor-pointer group
                                            ${selectedToppings.find(t => t.id === topping.id)
                                                ? 'bg-accent-orange/10 border-accent-orange shadow-[0_0_15px_rgba(255,107,53,0.2)]'
                                                : 'bg-white/5 border-white/5 hover:border-white/20'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="checkbox"
                                                className="hidden"
                                                checked={!!selectedToppings.find(t => t.id === topping.id)}
                                                onChange={() => toggleTopping(topping)}
                                            />
                                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                                                ${selectedToppings.find(t => t.id === topping.id) ? 'bg-accent-orange border-accent-orange' : 'border-white/20'}`}>
                                                {selectedToppings.find(t => t.id === topping.id) && <span className="text-white text-xs">✓</span>}
                                            </div>
                                            <span className="text-2xl">{topping.icon}</span>
                                            <span className="font-bold text-white transition-colors group-hover:text-accent-orange">{topping.name}</span>
                                        </div>
                                        <span className="font-black text-accent-yellow">+${topping.price.toFixed(2)}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Quantity & Add to Cart */}
                        <div className="pt-8 space-y-4">
                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl p-1 shrink-0 w-full sm:w-auto justify-between sm:justify-start">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="w-12 h-12 flex items-center justify-center text-xl font-bold hover:text-accent-orange transition-colors"
                                    >
                                        <FaMinus size={14} />
                                    </button>
                                    <span className="w-12 text-center font-black text-xl text-white">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="w-12 h-12 flex items-center justify-center text-xl font-bold hover:text-accent-orange transition-colors"
                                    >
                                        <FaPlus size={14} />
                                    </button>
                                </div>

                                <div className="w-full">
                                    <button
                                        onClick={handleAddToCart}
                                        className="w-full bg-accent-orange hover:bg-accent-orange/90 text-white font-black py-4 px-6 rounded-2xl shadow-xl shadow-accent-orange/20 transition flex items-center justify-center gap-2 active:scale-95"
                                    >
                                        <FaShoppingCart />
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetailModal
