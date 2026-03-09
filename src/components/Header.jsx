import { useState, useEffect } from 'react'
import { logout } from '../firebase/auth'

function Header({ onOrderClick, onOrdersClick, cartCount = 0, user, profile }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('home')

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const sections = ['home', 'menu', 'testimonials', 'about', 'contact']
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id)
                })
            },
            { threshold: 0.4 }
        )
        sections.forEach((id) => {
            const el = document.getElementById(id)
            if (el) observer.observe(el)
        })
        return () => observer.disconnect()
    }, [])

    const scrollToSection = (id) => {
        setActiveSection(id)
        const el = document.getElementById(id)
        if (el) {
            window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' })
            setMobileMenuOpen(false)
        }
    }

    const navLinks = [
        { id: 'home', label: 'Home' },
        { id: 'menu', label: 'Menu' },
        { id: 'testimonials', label: 'Reviews' },
        { id: 'about', label: 'About' },
        { id: 'contact', label: 'Contact' },
    ]

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            {/* Top utility bar — BurgerLab style */}
            <div className="bg-accent-orange/90 backdrop-blur-sm text-white text-[10px] sm:text-xs font-semibold tracking-wide">
                <div className="container-custom flex justify-between items-center py-1 md:py-1.5">
                    <div className="flex items-center gap-2 sm:gap-4">
                        <a href="https://www.google.com/maps/search/?api=1&query=R3V4%2BX2F,+Karachi+Cantonment,+Karachi,+Pakistan" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-white/80 transition-colors">
                            <span>📍</span>
                            <span className="hidden sm:inline">Find Us</span>
                        </a>
                        <a href="tel:+1234567890" className="flex items-center gap-1 hover:text-white/80 transition-colors">
                            <span>📞</span>
                            <span className="hidden sm:inline">(555) 123-4567</span>
                        </a>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="hidden sm:inline opacity-75">Open Daily: 11am – 11pm</span>
                        <span>🔥</span>
                    </div>
                </div>
            </div>

            {/* Main nav */}
            <div className={`transition-all duration-300 border-b
                ${scrolled
                    ? 'bg-bg-primary/95 backdrop-blur-xl border-white/10 shadow-xl py-2'
                    : 'bg-bg-primary border-white/5 py-3'
                }`}
            >
                <div className="container-custom">
                    <nav className="flex justify-between items-center">
                        {/* Logo */}
                        <button
                            onClick={() => scrollToSection('home')}
                            className="text-lg md:text-2xl font-extrabold font-outfit relative group"
                        >
                            <span className="text-white">BEEF</span>
                            <span className="text-accent-orange ml-1 transition-all duration-300 group-hover:text-accent-red inline-block group-hover:rotate-3 group-hover:scale-110">
                                SMASH
                            </span>
                        </button>

                        {/* Desktop Nav */}
                        <ul className="hidden md:flex gap-1 items-center">
                            {navLinks.map((link) => (
                                <li key={link.id}>
                                    <button
                                        onClick={() => scrollToSection(link.id)}
                                        className={`px-4 py-2 font-semibold transition-all duration-200 text-sm tracking-wide relative
                      ${activeSection === link.id
                                                ? 'text-accent-orange'
                                                : 'text-text-muted hover:text-white'
                                            }`}
                                    >
                                        {link.label}
                                        {activeSection === link.id && (
                                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-accent-orange rounded-full" />
                                        )}
                                    </button>
                                </li>
                            ))}
                        </ul>

                        {/* Right Controls */}
                        <div className="flex items-center gap-3">
                            {/* Admin link */}
                            {!user && (
                                <a href="/admin" className="hidden md:block text-xs text-text-muted hover:text-accent-orange transition-colors tracking-wide">
                                    Admin
                                </a>
                            )}
                            {user && (
                                <div className="hidden md:flex items-center gap-2">
                                    <div className="w-7 h-7 rounded-full bg-accent-orange flex items-center justify-center text-xs font-bold text-white border border-white/20">
                                        {profile?.displayName?.charAt(0) || user.email.charAt(0).toUpperCase()}
                                    </div>
                                    <button onClick={() => logout()} className="text-xs text-accent-red hover:underline uppercase tracking-wider">
                                        Logout
                                    </button>
                                </div>
                            )}

                            {/* Cart Button */}
                            <button
                                onClick={onOrderClick}
                                className="relative flex items-center gap-2 bg-accent-orange hover:bg-accent-red text-white font-bold text-sm px-4 py-2 rounded-full transition-all duration-200 active:scale-95"
                            >
                                <span>🛒</span>
                                <span className="hidden sm:inline font-outfit tracking-wide">Order</span>
                                {cartCount > 0 && (
                                    <span className="absolute -top-1.5 -right-1.5 bg-white text-accent-orange text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-black border-2 border-accent-orange shadow-lg">
                                        {cartCount}
                                    </span>
                                )}
                            </button>

                            {/* Mobile Hamburger */}
                            <button
                                className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-bg-secondary border border-white/10 text-white active:scale-90 transition-all"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                <span className="text-lg">{mobileMenuOpen ? '✕' : '☰'}</span>
                            </button>
                        </div>
                    </nav>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out
                    ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                    <div className="container-custom py-4 border-t border-white/5">
                        <ul className="flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <li key={link.id}>
                                    <button
                                        onClick={() => scrollToSection(link.id)}
                                        className={`w-full text-left py-3 px-4 rounded-lg font-semibold transition-all text-sm
                                            ${activeSection === link.id
                                                ? 'bg-accent-orange/15 text-accent-orange'
                                                : 'text-text-secondary hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                            <li className="pt-2 border-t border-white/5">
                                {user ? (
                                    <div className="flex items-center justify-between px-4 py-3 bg-white/5 rounded-lg">
                                        <span className="text-sm font-bold text-white">
                                            {profile?.displayName || user.email.split('@')[0]}
                                        </span>
                                        <button onClick={() => logout()} className="text-accent-red text-xs font-bold uppercase tracking-wider">Logout</button>
                                    </div>
                                ) : (
                                    <a href="/admin" className="block text-center py-3 text-text-muted text-sm hover:text-white">Admin Login</a>
                                )}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
