function Footer() {
    const year = new Date().getFullYear()

    const navLinks = ['Home', 'Menu', 'Reviews', 'About', 'Contact']
    const socials = [
        { label: 'FB', icon: 'f', href: '#' },
        { label: 'IG', icon: '📷', href: '#' },
        { label: 'TW', icon: '✕', href: '#' },
    ]

    return (
        <footer className="relative bg-[#0d0d0d] border-t border-white/8 overflow-hidden">
            {/* BurgerLab-style giant watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <span className="text-[16vw] font-black text-white/[0.025] font-outfit tracking-tight whitespace-nowrap">
                    BEEF SMASH
                </span>
            </div>

            {/* Top orange accent line */}
            <div className="h-1 bg-gradient-to-r from-accent-orange via-accent-red to-accent-orange" />

            {/* Main content */}
            <div className="container-custom py-16 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

                    {/* Brand column */}
                    <div className="md:col-span-1">
                        <h4 className="text-2xl font-black font-outfit tracking-tight mb-3">
                            <span className="text-accent-orange">BEEF</span>
                            <span className="text-white ml-1.5">SMASH</span>
                        </h4>
                        <p className="text-text-muted text-sm leading-relaxed mb-6 max-w-xs">
                            We didn't invent the hamburger. We just perfected it.
                            Locally sourced Angus beef, smashed fresh daily for that legendary lacey edge.
                        </p>
                        {/* Social icons */}
                        <div className="flex gap-3">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-text-muted hover:bg-accent-orange hover:text-white hover:border-accent-orange transition-all duration-300 hover:-translate-y-1 text-sm font-bold"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h5 className="text-white font-bold mb-5 uppercase tracking-widest text-xs">Navigate</h5>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link}>
                                    <a
                                        href={`#${link === 'Reviews' ? 'testimonials' : link.toLowerCase()}`}
                                        className="text-text-muted hover:text-accent-orange transition-colors text-sm flex items-center gap-2 group"
                                    >
                                        <span className="w-0 group-hover:w-3 h-0.5 bg-accent-orange rounded-full transition-all duration-300 overflow-hidden" />
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact info */}
                    <div>
                        <h5 className="text-white font-bold mb-5 uppercase tracking-widest text-xs">Find Us</h5>
                        <ul className="space-y-4 text-sm text-text-muted">
                            <li className="flex items-start gap-3">
                                <span className="text-accent-orange mt-0.5">📍</span>
                                <div>
                                    <p className="text-white font-semibold text-xs uppercase tracking-wider mb-0.5">Flagship Store</p>
                                    123 Burger Street, Food District
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-accent-orange">📞</span>
                                <a href="tel:+15551234567" className="hover:text-accent-orange transition-colors">(555) 123-4567</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-accent-orange mt-0.5">⏰</span>
                                <div>
                                    <p><span className="text-white">Sun – Thu:</span> 11am – 10pm</p>
                                    <p><span className="text-white">Fri – Sat:</span> 11am – Midnight</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-text-muted text-xs">
                        © {year} <span className="text-accent-orange font-bold">Beef Smash</span>. Made with 🔥 and real beef.
                    </p>
                    <div className="flex gap-6 text-xs text-text-muted">
                        {['Privacy', 'Terms', 'Franchise'].map((l) => (
                            <a key={l} href="#" className="hover:text-accent-orange transition-colors">{l}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
