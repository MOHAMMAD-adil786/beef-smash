import Header from './Header'
import Hero from './Hero'
import Menu from './Menu'

import Testimonials from './Testimonials'
import About from './About'
import Contact from './Contact'

import Footer from './Footer'
import OrderModal from './OrderModal'
import { useState, useEffect } from 'react'
import { subscribeToCart, addToCartFirestore } from '../firebase/cart'
import ProductDetailModal from './ProductDetailModal'

function HomePage({ user, profile }) {
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
    const [selectedItem, setSelectedItem] = useState(null)
    const [cart, setCart] = useState([])

    // Subscribe to Firestore cart if user is logged in
    useEffect(() => {
        if (!user) {
            setCart([]);
            return;
        }

        const unsubscribe = subscribeToCart(user.uid, (firestoreItems) => {
            setCart(firestoreItems);
        });

        return () => unsubscribe();
    }, [user]);

    const openOrderModal = () => setIsOrderModalOpen(true)
    const closeOrderModal = () => setIsOrderModalOpen(false)

    const addToCart = async (item) => {
        if (user) {
            // Firestore path: Add to Firestore directly
            await addToCartFirestore(user.uid, item);
        } else {
            // Guest path (for now, or could implement local storage)
            const toppingsKey = item.selectedToppings
                ? item.selectedToppings.map(t => t.id).sort().join('-')
                : '';
            const cartId = `${item.id}-${toppingsKey}`;

            const existingItem = cart.find(i => (i.cartId || i.id) === cartId)

            if (existingItem) {
                setCart(cart.map(i => (i.cartId || i.id) === cartId
                    ? { ...i, quantity: (i.quantity || 1) + (item.quantity || 1) }
                    : i))
            } else {
                setCart([...cart, { ...item, cartId, quantity: item.quantity || 1 }])
            }
        }

        // Auto-open the sidebar cart
        setIsOrderModalOpen(true)

        // Show notification
        const notification = document.createElement('div')
        notification.className = 'fixed bottom-4 right-4 bg-accent-orange text-white px-6 py-3 rounded-lg shadow-2xl z-50 animate-fade-in-up font-bold'
        notification.innerText = `🔥 Added ${item.name} to Cart!`
        document.body.appendChild(notification)
        setTimeout(() => notification.remove(), 2000)
    }

    return (
        <div className="App">
            <Header
                onOrderClick={openOrderModal}

                cartCount={cart.length}
                user={user}
                profile={profile}
            />
            <Hero onOrderClick={openOrderModal} />
            <Menu
                onOrderClick={openOrderModal}
                addToCart={addToCart}
                onItemClick={setSelectedItem}
            />
            <ProductDetailModal
                item={selectedItem}
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                onAddToCart={addToCart}
            />
            <Testimonials user={user} />
            <About />
            <Contact />

            <Footer />



            <OrderModal
                isOpen={isOrderModalOpen}
                onClose={closeOrderModal}
                cart={cart}
                setCart={setCart}
                user={user}
                total={cart.reduce((sum, item) => {
                    const price = typeof item.price === 'string'
                        ? (parseFloat(item.price.replace('$', '')) || 0)
                        : (item.price || 0);
                    return sum + (price * (item.quantity || 1));
                }, 0).toFixed(2)}
            />
        </div>
    )
}

export default HomePage
