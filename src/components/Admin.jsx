import { useState, useEffect } from 'react'
import { logout } from '../firebase/auth'
import { subscribeToMenu, addMenuItem, updateMenuItem, deleteMenuItem } from '../firebase/menu'
import { subscribeToMessages, markMessageAsRead, deleteMessage } from '../firebase/messages'
import { subscribeToAllOrders, updateOrderStatus, deleteOrder } from '../firebase/orders'
import { subscribeToReviews, deleteReview, updateReviewStatus } from '../firebase/reviews'

function Admin() {
    const [activeTab, setActiveTab] = useState('menu')
    const [menu, setMenu] = useState([])
    const [messages, setMessages] = useState([])
    const [orders, setOrders] = useState([])
    const [reviews, setReviews] = useState([])
    const [loading, setLoading] = useState(true)
    const [editingItem, setEditingItem] = useState(null)
    const [isSaving, setIsSaving] = useState(false)
    const [imageFile, setImageFile] = useState(null)

    useEffect(() => {
        let unsubscribe = () => { };

        setLoading(true);

        if (activeTab === 'menu') {
            unsubscribe = subscribeToMenu(setMenu);
        } else if (activeTab === 'messages') {
            unsubscribe = subscribeToMessages(setMessages);
        } else if (activeTab === 'orders') {
            unsubscribe = subscribeToAllOrders(setOrders);
        } else if (activeTab === 'reviews') {
            unsubscribe = subscribeToReviews(setReviews, 50);
        }

        setLoading(false);

        return () => {
            if (typeof unsubscribe === 'function') {
                unsubscribe();
            }
        };
    }, [activeTab])

    const handleLogout = async () => {
        await logout()
    }

    const handleSaveItem = async (e) => {
        e.preventDefault()
        setIsSaving(true)
        try {
            const { id, ...itemData } = editingItem
            let result;
            if (id === 'new') {
                result = await addMenuItem(itemData, imageFile)
            } else {
                result = await updateMenuItem(id, itemData, imageFile)
            }

            if (!result.error) {
                setEditingItem(null)
                setImageFile(null)
            } else {
                alert(result.error)
            }
        } catch (err) {
            console.error('Save error:', err)
        } finally {
            setIsSaving(false)
        }
    }

    const handleDeleteItem = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            const result = await deleteMenuItem(id)
            if (result.error) alert(result.error)
        }
    }

    const handleToggleReviewStatus = async (id, currentStatus) => {
        const result = await updateReviewStatus(id, !currentStatus)
        if (result.error) alert(result.error)
    }

    const handleDeleteReview = async (id) => {
        if (window.confirm('Delete this review?')) {
            const result = await deleteReview(id)
            if (result.error) alert(result.error)
        }
    }

    const handleDeleteOrder = async (id) => {
        if (window.confirm('Delete this order? This action cannot be undone.')) {
            const result = await deleteOrder(id)
            if (result.error) alert(result.error)
        }
    }

    const handleDeleteMessage = async (id) => {
        if (window.confirm('Delete this message?')) {
            const result = await deleteMessage(id)
            if (result.error) alert(result.error)
        }
    }

    return (
        <div className="min-h-screen bg-bg-primary text-white flex flex-col md:flex-row">
            {/* Navigation - Responsive Sidebar/TopBar */}
            <div className="w-full md:w-64 bg-bg-secondary border-b md:border-b-0 md:border-r border-white/5 flex flex-col pt-4 md:pt-0">
                <div className="px-6 pb-4 md:py-8 border-b border-white/5 md:border-0">
                    <h2 className="text-xl md:text-2xl font-black text-accent-orange">BEEF SMASH</h2>
                    <p className="text-[10px] text-text-muted uppercase tracking-widest">Admin Panel</p>
                </div>

                <nav className="flex md:flex-col overflow-x-auto md:overflow-x-visible no-scrollbar p-2 md:p-4 gap-1 md:space-y-1">
                    {[
                        { id: 'menu', label: 'Menu', emoji: '🍔' },
                        { id: 'orders', label: 'Orders', emoji: '📦' },
                        { id: 'messages', label: 'Messages', emoji: '📩' },
                        { id: 'reviews', label: 'Reviews', emoji: '⭐' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap flex-shrink-0 text-sm md:text-base ${activeTab === tab.id ? 'bg-accent-orange text-white shadow-glow-orange/20' : 'hover:bg-white/5 text-text-muted'}`}
                        >
                            <span>{tab.emoji}</span>
                            <span>{tab.label}</span>
                        </button>
                    ))}

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-text-muted hover:text-accent-red transition-colors whitespace-nowrap ml-auto md:ml-0 md:mt-8"
                    >
                        <span>🚪</span>
                        <span className="hidden md:inline">Logout</span>
                    </button>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-grow p-4 md:p-10 overflow-y-auto">
                <header className="mb-8 md:mb-12 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <h1 className="text-3xl md:text-4xl font-bold capitalize">{activeTab} <span className="text-accent-orange">Management</span></h1>
                    {activeTab === 'menu' && (
                        <div className="flex gap-2 w-full sm:w-auto">
                            <button
                                onClick={async () => {
                                    if (window.confirm('This will add the 18 BurgerLab items. It will NOT delete existing items. Continue?')) {
                                        const newItems = [
                                            // Smash Burgers
                                            { name: "Oklahoma Onion Smash", description: "Beef smashed with paper-thin white onions for a sweet, caramelized, charred flavor. Served with double cheese.", price: "$9.99", category: "Smash Burgers", image: "/oklahoma_onion_smash.png", inStock: true, badge: "Must Try" },
                                            { name: "Firehouse Smash", description: "Spicy fried chicken burger with fiery hot mayo and crisp lettuce. A local favorite.", price: "$10.49", category: "Smash Burgers", image: "/hero_burger_1769985453618.png", inStock: true, badge: "Spicy" },
                                            { name: "Old School Smash", description: "Smashed beef with caramelized onions, tomatoes, lettuce, smoked mayo, and jalapeno sauce.", price: "$9.49", category: "Smash Burgers", image: "/classic_smash_burger_1769985467683.png", inStock: true },
                                            { name: "All American Double", description: "Classic double smashed beef patties with melted American cheese and pickles.", price: "$11.99", category: "Smash Burgers", image: "/double_smash_burger_1769985483236.png", inStock: true },
                                            
                                            // Premium Burgers
                                            { name: "The Big Bang", description: "Smashed beef patty, flavorful pepperonis, crispy onion rings, and fresh toppings.", price: "$14.99", category: "Premium Burgers", image: "/loaded_burger_1769985500210.png", inStock: true, badge: "Extreme" },
                                            { name: "Quadra Smash", description: "Four smashed beef patties topped with melted cheese and crispy onion rings. For the ultimate hunger.", price: "$18.99", category: "Premium Burgers", image: "/loaded_burger_1769985500210.png", inStock: true },
                                            { name: "The Boss", description: "Premium beef blend with luxury toppings and our secret house sauce.", price: "$15.49", category: "Premium Burgers", image: "/mushroom_swiss_burger_1769990842886.png", inStock: true },
                                            { name: "Nuker Beef", description: "Beef patty with a fried cheese portion, fries, and animal sauce inside the burger.", price: "$13.99", category: "Premium Burgers", image: "/mushroom_swiss_burger_1769990842886.png", inStock: true },

                                            // Fries & Sides
                                            { name: "Animal Style Fries", description: "Crispy fries smothered in our signature smash sauce, melted cheese, and caramelized onions.", price: "$6.99", category: "Fries & Sides", image: "/loaded_fries.png", inStock: true, badge: "Fan Favorite" },
                                            { name: "Gourmet Fries", description: "Thin-cut fries served with choice of Smokey Mayo or BBQ Hickory sauce.", price: "$4.99", category: "Fries & Sides", image: "/crispy_fries_1769985517280.png", inStock: true },
                                            { name: "Jalapeno Cheese Bites", description: "Crispy delights filled with a creamy blend of mozzarella and jalapenos.", price: "$5.99", category: "Fries & Sides", image: "/loaded_fries.png", inStock: true },
                                            { name: "Chicken Tenders", description: "Tender, boneless chicken pieces, perfectly seasoned and breaded.", price: "$7.99", category: "Fries & Sides", image: "/loaded_fries.png", inStock: true },

                                            // Drinks
                                            { name: "Hand-Spun Shake", description: "Thick creamy milkshake made with real vanilla beans or chocolate.", price: "$5.99", category: "Drinks", image: "/milkshake.png", inStock: true },
                                            { name: "Peach Iced Tea", description: "Refreshing cold brewed tea with a hint of natural peach flavor.", price: "$3.99", category: "Drinks", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=400&auto=format&fit=crop", inStock: true },

                                            // Add-ons
                                            { name: "Extra Cheese", description: "Add a slice of melted American or Swiss cheese.", price: "$1.00", category: "Add-ons", image: "https://images.unsplash.com/photo-1552763127-4c8d335020e0?q=80&w=400&auto=format&fit=crop", inStock: true },
                                            { name: "Extra Beef Patty", description: "Add one extra smashed beef patty to your burger.", price: "$3.50", category: "Add-ons", image: "/classic_smash_burger_1769985467683.png", inStock: true },
                                            { name: "Turkey Bacon", description: "Crispy halal turkey bacon strips for extra crunch.", price: "$2.50", category: "Add-ons", image: "https://images.unsplash.com/photo-1606851682841-940716617684?q=80&w=400&auto=format&fit=crop", inStock: true },
                                            { name: "Jalapenos", description: "Extra spicy jalapeno slices.", price: "$0.50", category: "Add-ons", image: "https://images.unsplash.com/photo-1597362868123-d5d44283329f?q=80&w=400&auto=format&fit=crop", inStock: true }
                                        ];
                                        
                                        setIsSaving(true);
                                        for (const item of newItems) {
                                            await addMenuItem(item, null);
                                        }
                                        setIsSaving(false);
                                        alert('✅ 18 Items added successfully!');
                                    }
                                }}
                                className="btn btn-secondary px-6 py-2 w-full sm:w-auto text-sm border-accent-orange/30 text-accent-orange hover:bg-accent-orange/10"
                            >
                                ⚡ Seed Menu
                            </button>
                            <button
                                onClick={() => setEditingItem({ id: 'new', name: '', category: 'Smash Burgers', price: '', description: '', image: '', inStock: true })}
                                className="btn btn-primary px-6 py-2 w-full sm:w-auto text-sm"
                            >
                                + Add Item
                            </button>
                        </div>
                    )}
                </header>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent-orange"></div>
                    </div>
                ) : (
                    <div className="animate-fade-in">
                        {activeTab === 'menu' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                                {menu.map(item => (
                                    <div key={item.id} className="bg-bg-card border border-white/5 p-4 rounded-xl flex flex-col xs:flex-row items-center justify-between gap-4">
                                        <div className="flex items-center gap-4 w-full">
                                            <img
                                                src={item.image}
                                                className="w-16 h-16 xs:w-12 xs:h-12 object-contain bg-black/50 rounded-lg flex-shrink-0"
                                                alt=""
                                                onError={(e) => e.target.src = '/classic_smash_burger_1769985467683.png'}
                                            />
                                            <div className="min-w-0 flex-grow">
                                                <h3 className="font-bold truncate">{item.name}</h3>
                                                <p className="text-xs text-text-muted truncate">{item.category} • {item.price}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2 w-full xs:w-auto">
                                            <button
                                                onClick={() => setEditingItem(item)}
                                                className="flex-grow xs:flex-initial text-accent-orange hover:text-white transition-colors font-bold px-4 py-2 border border-accent-orange/20 rounded-lg hover:bg-accent-orange/10 text-xs"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDeleteItem(item.id)}
                                                className="flex-grow xs:flex-initial text-accent-red hover:text-white transition-colors font-bold px-4 py-2 border border-accent-red/20 rounded-lg hover:bg-accent-red/10 text-xs"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'orders' && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                {orders.map(order => (
                                    <div key={order.id} className="bg-bg-card border border-white/5 p-5 md:p-6 rounded-xl flex flex-col justify-between gap-6 shadow-xl">
                                        <div className="flex flex-col gap-4">
                                            <div className="flex justify-between items-start">
                                                <div className="flex flex-col gap-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[10px] font-mono text-text-muted bg-white/5 px-2 py-0.5 rounded">#{order.id.slice(-6)}</span>
                                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${order.status === 'pending' ? 'bg-accent-orange/20 text-accent-orange' :
                                                            order.status === 'preparing' ? 'bg-blue-500/20 text-blue-400' :
                                                                order.status === 'ready' ? 'bg-accent-yellow/20 text-accent-yellow' :
                                                                    'bg-green-500/20 text-green-400'
                                                            }`}>
                                                            {order.status}
                                                        </span>
                                                    </div>
                                                    <h3 className="text-lg font-bold text-white">{order.customerName}</h3>
                                                    <p className="text-sm text-accent-orange font-medium">{order.phone}</p>
                                                </div>
                                                <span className="text-2xl font-black text-white">{order.total}</span>
                                            </div>

                                            <div className="bg-black/20 rounded-lg p-3 space-y-2 border border-white/5">
                                                {order.items?.map((item, idx) => (
                                                    <div key={idx} className="text-sm text-text-secondary flex justify-between">
                                                        <span>{item.quantity}x <span className="text-white">{item.name}</span></span>
                                                        <span className="text-xs text-text-muted">{item.price}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            {order.address && (
                                                <p className="text-xs text-text-muted flex gap-2">
                                                    <span>📍</span>
                                                    <span>{order.address}</span>
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/5">
                                            <button
                                                onClick={() => handleDeleteOrder(order.id)}
                                                className="text-accent-red hover:text-white transition-colors font-bold px-4 py-2 border border-accent-red/20 rounded-lg hover:bg-accent-red/10 text-xs"
                                            >
                                                Delete
                                            </button>

                                            <div className="flex-grow sm:flex-grow-0">
                                                <select
                                                    value={order.status}
                                                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                    className="w-full bg-bg-primary border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-accent-orange transition-colors appearance-none cursor-pointer"
                                                >
                                                    <option value="pending">Pending</option>
                                                    <option value="preparing">Preparing</option>
                                                    <option value="ready">Ready</option>
                                                    <option value="delivered">Delivered</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'messages' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {messages.map(msg => (
                                    <div key={msg.id} className={`bg-bg-card border ${msg.status === 'unread' ? 'border-accent-orange/30 shadow-glow-orange/5' : 'border-white/5'} p-5 md:p-6 rounded-xl flex flex-col justify-between`}>
                                        <div className="mb-4">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="min-w-0 pr-4">
                                                    <span className="font-bold block truncate text-lg">{msg.name}</span>
                                                    <span className="text-xs text-text-muted block truncate mb-1">{msg.email}</span>
                                                    <span className="text-xs text-accent-orange font-medium">{msg.phone}</span>
                                                </div>
                                                <span className="text-[10px] text-text-muted whitespace-nowrap bg-white/5 px-2 py-1 rounded">
                                                    {new Date(msg.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                                </span>
                                            </div>
                                            <p className="text-sm text-text-secondary leading-relaxed bg-black/20 p-3 rounded-lg border border-white/5">"{msg.message}"</p>
                                        </div>

                                        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/5">
                                            <button
                                                onClick={() => handleDeleteMessage(msg.id)}
                                                className="text-accent-red hover:text-white transition-colors font-bold px-4 py-2 border border-accent-red/20 rounded-lg hover:bg-accent-red/10 text-xs"
                                            >
                                                Delete
                                            </button>

                                            {msg.status === 'unread' && (
                                                <button
                                                    onClick={() => markMessageAsRead(msg.id)}
                                                    className="bg-accent-orange/10 text-accent-orange font-bold uppercase text-[10px] px-3 py-2 rounded-lg border border-accent-orange/20 hover:bg-accent-orange hover:text-white transition-all"
                                                >
                                                    Mark Read
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {reviews.map(review => (
                                    <div key={review.id} className="bg-bg-card border border-white/5 p-6 rounded-xl relative group">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex flex-col">
                                                <div className="flex text-accent-yellow mb-1">
                                                    {'★'.repeat(review.stars || 5)}
                                                </div>
                                                {review.createdAt && (
                                                    <span className="text-[10px] text-text-muted">
                                                        {new Date(review.createdAt).toLocaleDateString()} {new Date(review.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleToggleReviewStatus(review.id, review.isApproved)}
                                                    className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${review.isApproved ? 'bg-green-500/20 text-green-400' : 'bg-accent-yellow/20 text-accent-yellow'}`}
                                                >
                                                    {review.isApproved ? 'Approved' : 'Approve'}
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteReview(review.id)}
                                                    className="text-accent-red hover:bg-accent-red/10 px-2 py-1 rounded transition-colors text-xs font-bold uppercase border border-accent-red/20"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                        <p className="text-sm text-text-secondary italic mb-4">"{review.text}"</p>
                                        <div className="flex items-center gap-2 border-t border-white/5 pt-3">
                                            <div className="w-6 h-6 rounded-full bg-accent-orange flex items-center justify-center text-[10px] font-bold">
                                                {(review.author || 'G').charAt(0).toUpperCase()}
                                            </div>
                                            <span className="text-xs font-bold">{review.author || 'Guest'}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Edit Modal - Optimized for Mobile */}
            {editingItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-black/90 backdrop-blur-md">
                    <form
                        onSubmit={handleSaveItem}
                        className="bg-bg-card border-0 sm:border border-white/10 p-6 sm:p-8 rounded-none sm:rounded-2xl w-full max-w-lg h-full sm:h-auto sm:max-h-[90vh] overflow-y-auto flex flex-col"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">{editingItem.id === 'new' ? 'Add New Item' : 'Edit Menu Item'}</h2>
                            <button type="button" onClick={() => setEditingItem(null)} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full text-text-muted hover:text-white transition-colors">✕</button>
                        </div>

                        <div className="space-y-5 flex-grow">
                            <div>
                                <label className="block text-sm mb-1 text-text-muted">Item Name</label>
                                <input
                                    type="text" required
                                    value={editingItem.name}
                                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                                    className="w-full bg-bg-primary border border-gray-800 rounded-lg px-4 py-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm mb-1 text-text-muted">Price</label>
                                <input
                                    type="text" required
                                    value={editingItem.price}
                                    onChange={(e) => setEditingItem({ ...editingItem, price: e.target.value })}
                                    className="w-full bg-bg-primary border border-gray-800 rounded-lg px-4 py-2"
                                    placeholder="$8.99"
                                />
                            </div>
                            <div>
                                <label className="block text-sm mb-1 text-text-muted">Category</label>
                                <select
                                    value={editingItem.category}
                                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                                    className="w-full bg-bg-primary border border-gray-800 rounded-lg px-4 py-2"
                                >
                                    {['Smash Burgers', 'Premium Burgers', 'Fries & Sides', 'Drinks', 'Add-ons'].map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm mb-1 text-text-muted">Description</label>
                                <textarea
                                    value={editingItem.description}
                                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                                    className="w-full bg-bg-primary border border-gray-800 rounded-lg px-4 py-2 h-24"
                                />
                            </div>
                            <div>
                                <label className="block text-sm mb-1 text-text-muted">Image URL (or upload below)</label>
                                <input
                                    type="text"
                                    value={editingItem.image}
                                    onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                                    className="w-full bg-bg-primary border border-gray-800 rounded-lg px-4 py-2"
                                    placeholder="/classic_smash_burger_1769985467683.png"
                                />
                            </div>
                            <div>
                                <label className="block text-sm mb-1 text-text-muted">Upload Image (Storage)</label>
                                <input
                                    type="file"
                                    onChange={(e) => setImageFile(e.target.files[0])}
                                    className="w-full bg-bg-primary border border-gray-800 rounded-lg px-4 py-2 text-sm"
                                    accept="image/*"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="inStock"
                                    checked={editingItem.inStock}
                                    onChange={(e) => setEditingItem({ ...editingItem, inStock: e.target.checked })}
                                />
                                <label htmlFor="inStock">In Stock</label>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button type="submit" disabled={isSaving} className="btn btn-primary flex-grow py-3">
                                {isSaving ? 'Saving...' : 'Save Changes'}
                            </button>
                            <button type="button" onClick={() => setEditingItem(null)} className="btn btn-secondary flex-grow py-3">Cancel</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    )
}

export default Admin
