import { useState, useEffect, useRef } from 'react'
import { subscribeToMenu, addMenuItem } from '../firebase/menu'

const categoryIcons = {
    'All': '🍽️',
    'Smash Burgers': '🍔',
    'Premium Burgers': '🏆',
    'Fries & Sides': '🍟',
    'Drinks': '🥤',
    'Add-ons': '➕',
}

function Menu({ onOrderClick, addToCart, onItemClick }) {
    const [menuItems, setMenuItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [activeCategory, setActiveCategory] = useState('All')
    const [stickyRibbon, setStickyRibbon] = useState(false)
    const menuRef = useRef(null)
    const ribbonRef = useRef(null)

    const categories = ['All', 'Smash Burgers', 'Premium Burgers', 'Fries & Sides', 'Drinks', 'Add-ons']

    // Sticky ribbon on scroll
    useEffect(() => {
        const handleScroll = () => {
            if (menuRef.current) {
                const top = menuRef.current.getBoundingClientRect().top
                setStickyRibbon(top <= 72)
            }
        }
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        setLoading(true)
        const unsubscribe = subscribeToMenu((items) => {
            if (items.length > 0) {
                setMenuItems(items)
                setError(null)
            } else {
                setError("No items found in Firestore. Showing cached menu.")
                setMenuItems([
                    { id: 1, name: "Classic Smash", description: "The original. Juicy smashed beef, melted cheese, soft bun, bold sauce.", price: "$8.99", category: "Smash Burgers", image: "/classic_smash_burger_1769985467683.png", badge: "Best Seller", inStock: true },
                    { id: 2, name: "Double Smash", description: "Double meat, double cheese, double the flavor.", price: "$11.99", category: "Smash Burgers", image: "/double_smash_burger_1769985483236.png", inStock: true },
                    { id: 3, name: "Beef Shack", description: "Fresh lettuce, tomatoes, pickles, and our signature shack sauce.", price: "$10.99", category: "Premium Burgers", image: "/loaded_burger_1769985500210.png", inStock: true, badge: "Popular" },
                    { id: 4, name: "Signature Fries", description: "Thin-cut, sea salted, and perfectly crispy.", price: "$3.99", category: "Fries & Sides", image: "/crispy_fries_1769985517280.png", inStock: true }
                ])
            }
            setLoading(false)
        }, (err) => {
            setError(err.message || "Failed to subscribe to menu updates.")
            setLoading(false)
        })
        return () => unsubscribe()
    }, [])

    const filteredItems = activeCategory === 'All'
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory)

    const selectCategory = (cat) => {
        setActiveCategory(cat)
        // Smooth scroll to menu section
        if (menuRef.current) {
            const top = menuRef.current.getBoundingClientRect().top + window.scrollY - 130
            window.scrollTo({ top, behavior: 'smooth' })
        }
    }

    return (
        <section id="menu" ref={menuRef} className="bg-bg-primary relative">

            {/* Section header */}
            <div className="bg-bg-secondary border-b border-white/5 py-12 text-center">
                <div className="container-custom">
                    <span className="text-accent-orange font-bold tracking-widest uppercase text-sm mb-2 block">Feast Your Eyes</span>
                    <h2 className="text-4xl md:text-6xl mb-3">
                        Our <span className="text-gradient">Menu</span>
                    </h2>
                    <p className="text-text-muted max-w-xl mx-auto text-base">
                        Click any item to see full details and customize your order.
                    </p>
                </div>
            </div>

            {/* ————— BurgerLab-style Sticky Category Ribbon ————— */}
            <div
                ref={ribbonRef}
                className={`z-40 bg-bg-primary/98 backdrop-blur-xl border-b border-white/8 transition-all duration-300
                    ${stickyRibbon ? 'sticky top-[72px] shadow-lg shadow-black/30' : ''}`}
            >
                <div className="container-custom">
                    <div className="flex overflow-x-auto no-scrollbar gap-1 py-2 snap-x snap-mandatory pr-6">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => selectCategory(cat)}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap flex-shrink-0 transition-all duration-200 border snap-start scroll-mx-4
                                    ${activeCategory === cat
                                        ? 'bg-accent-orange border-accent-orange text-white shadow-lg shadow-accent-orange/20 scale-105'
                                        : 'bg-transparent border-white/10 text-text-muted hover:border-accent-orange/50 hover:text-white'
                                    }`}
                            >
                                <span>{categoryIcons[cat] || '🍽️'}</span>
                                <span>{cat}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ————— Menu Grid ————— */}
            <div className="py-12">
                <div className="container-custom">

                    {/* Full-width category banner — BurgerLab style */}
                    {activeCategory !== 'All' && (
                        <div className="w-full bg-accent-orange/10 border border-accent-orange/20 rounded-2xl px-8 py-5 mb-10 flex items-center gap-4">
                            <span className="text-4xl">{categoryIcons[activeCategory]}</span>
                            <div>
                                <h3 className="text-2xl md:text-3xl font-black text-white font-outfit tracking-tight uppercase">
                                    {activeCategory}
                                </h3>
                                <p className="text-text-muted text-sm">{filteredItems.length} items available</p>
                            </div>
                        </div>
                    )}

                    {loading ? (
                        <div className="flex justify-center py-24">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-orange" />
                        </div>
                    ) : error ? (
                        <div className="text-center py-16 text-red-400 text-sm">{error}</div>
                    ) : filteredItems.length === 0 ? (
                        <div className="text-center py-16 text-text-muted">No items in this category.</div>
                    ) : (
                        /* BurgerLab-style grid: image left, info right on sm+, stack on mobile */
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
                            {filteredItems.map((item) => {
                                if (!item) return null
                                return (
                                    <div
                                        key={item.id}
                                        onClick={() => item.inStock !== false && onItemClick && onItemClick(item)}
                                        className={`group relative bg-bg-card rounded-2xl overflow-hidden border border-white/5 cursor-pointer
                                            transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40 hover:border-accent-orange/20
                                            ${item.inStock === false ? 'opacity-60 grayscale cursor-not-allowed' : ''}`}
                                    >
                                        {/* Out of stock */}
                                        {item.inStock === false && (
                                            <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none">
                                                <span className="bg-black/80 text-white px-4 py-2 rounded-lg font-black rotate-12 border-2 border-accent-red text-sm">OUT OF STOCK</span>
                                            </div>
                                        )}

                                        {/* Badge */}
                                        {item.badge && (
                                            <div className="absolute top-3 left-3 z-20 bg-accent-red text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                                                {item.badge}
                                            </div>
                                        )}

                                        {/* Image */}
                                        <div className="relative h-32 sm:h-48 bg-gradient-to-br from-bg-secondary to-bg-primary overflow-hidden flex items-center justify-center">
                                            <div className="absolute inset-0 bg-accent-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-28 sm:h-40 w-auto object-contain transform transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-1 drop-shadow-2xl"
                                                onError={(e) => { e.target.style.opacity = '0.3' }}
                                            />
                                        </div>

                                        {/* Card body */}
                                        <div className="p-4 sm:p-5">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-base font-bold text-text-primary group-hover:text-accent-orange transition-colors leading-tight flex-1 mr-2">
                                                    {item.name}
                                                </h3>
                                                {/* BurgerLab-style price pill */}
                                                <span className="price-pill shrink-0">
                                                    {item.price}
                                                </span>
                                            </div>

                                            <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-2">
                                                {item.description}
                                            </p>

                                            <div className="flex justify-between items-center pt-3 border-t border-white/5">
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted bg-black/30 px-2 py-1 rounded">
                                                    {item.category}
                                                </span>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        item.inStock !== false && onItemClick && onItemClick(item)
                                                    }}
                                                    className="flex items-center gap-1.5 bg-accent-orange hover:bg-accent-red text-white text-xs font-bold px-3 py-2 rounded-full transition-all duration-200 active:scale-90"
                                                >
                                                    <span>＋</span> Add
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}

                    {/* Bottom CTA strip */}
                    <div className="text-center border-t border-white/5 pt-12 mt-4">
                        <div className="flex items-center justify-center gap-1 mb-3 text-accent-yellow text-lg">
                            {'⭐⭐⭐⭐⭐'.split('').map((s, i) => (
                                <span key={i} className="animate-bounce-slow" style={{ animationDelay: `${i * 0.1}s` }}>{s}</span>
                            ))}
                        </div>
                        <p className="text-text-secondary font-medium italic mb-8">
                            "Loved by customers for juicy beef patties and bold American smash flavor."
                        </p>
                        <a href="https://www.google.com/maps/search/?api=1&query=R3V4%2BX2F,+Karachi+Cantonment,+Karachi,+Pakistan" target="_blank" rel="noopener noreferrer" className="btn btn-secondary text-base px-10 py-4">
                            📍 Visit Beef Smash
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Menu
