import { useState, useEffect, useRef } from 'react'

const slides = [
    {
        badge: '🔥 #1 Smash Burger in Town',
        title: 'CRUST.',
        titleAccent: 'CRUNCH.',
        titleEnd: 'CRAVE.',
        sub: "We don't just cook burgers — we forge them. Premium Angus beef, smashed impossibly thin for that legendary lacey edge.",
        bg: 'from-bg-primary via-bg-secondary to-bg-primary',
        image: '/hero_burger_1769985453618.png'
    },
    {
        badge: '⭐ Customer Favorite',
        title: 'DOUBLE.',
        titleAccent: 'STACKED.',
        titleEnd: 'BOLD.',
        sub: "Two smash patties, melted cheese, secret sauce. Built for people who don't do ordinary.",
        bg: 'from-bg-primary via-accent-red/10 to-bg-primary',
        image: '/double_smash_burger_1769985483236.png'
    },
    {
        badge: '🆕 New on the Menu',
        title: 'FRESH.',
        titleAccent: 'LOADED.',
        titleEnd: 'FIRED.',
        sub: "Hand-picked ingredients. Freshly baked buns. Flavors that hit different — every single time.",
        bg: 'from-bg-primary via-accent-orange/10 to-bg-primary',
        image: '/loaded_burger_1769985500210.png'
    }
]

function Hero({ onOrderClick }) {
    const [activeSlide, setActiveSlide] = useState(0)
    const intervalRef = useRef(null)

    const startInterval = () => {
        intervalRef.current = setInterval(() => {
            setActiveSlide(prev => (prev + 1) % slides.length)
        }, 4500)
    }

    useEffect(() => {
        startInterval()
        return () => clearInterval(intervalRef.current)
    }, [])

    const goTo = (i) => {
        setActiveSlide(i)
        clearInterval(intervalRef.current)
        startInterval()
    }

    const slide = slides[activeSlide]

    return (
        <section id="home" className="min-h-[100svh] flex flex-col relative overflow-hidden pt-[88px] bg-bg-primary">
            {/* Ambient blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-accent-orange/8 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-accent-red/8 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
            </div>

            {/* Running ticker — BurgerLab style */}
            <div className="bg-accent-orange text-white overflow-hidden py-2 relative z-10 shrink-0">
                <div className="marquee-track whitespace-nowrap text-sm font-bold tracking-widest select-none">
                    {Array(8).fill('🍔 BEEF SMASH &nbsp;&nbsp;•&nbsp;&nbsp; PREMIUM ANGUS BEEF &nbsp;&nbsp;•&nbsp;&nbsp; MADE FRESH DAILY &nbsp;&nbsp;•&nbsp;&nbsp; ORDER NOW &nbsp;&nbsp;•&nbsp;&nbsp;').map((t, i) => (
                        <span key={i} dangerouslySetInnerHTML={{ __html: t }} />
                    ))}
                </div>
            </div>

            {/* Main hero content */}
            <div className="flex-1 flex items-center relative z-10">
                <div className="container-custom w-full">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 py-16">

                        {/* Left: Text */}
                        <div className="flex-1 text-center lg:text-left" key={activeSlide}>
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-orange/15 border border-accent-orange/30 text-accent-orange text-sm font-bold tracking-wide mb-8 animate-fade-in">
                                {slide.badge}
                            </div>

                            {/* Giant headline */}
                            <h1 className="text-[clamp(2.5rem,10vw,8rem)] leading-[0.9] mb-6 sm:mb-8 animate-fade-in-up">
                                <span className="block text-text-primary">{slide.title}</span>
                                <span className="block text-gradient">{slide.titleAccent}</span>
                                <span className="block text-text-primary">{slide.titleEnd}</span>
                            </h1>

                            <p className="text-text-muted text-lg md:text-xl max-w-lg mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                                {slide.sub}
                            </p>

                            {/* CTAs */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                                <button onClick={onOrderClick} className="btn btn-primary text-lg px-10 py-4 shadow-2xl shadow-accent-orange/20">
                                    Order Now 🍔
                                </button>
                                <a href="#menu" className="btn btn-secondary text-lg px-10 py-4">
                                    Explore Menu
                                </a>
                            </div>

                            {/* Slide dots */}
                            <div className="flex gap-2 justify-center lg:justify-start mt-10">
                                {slides.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => goTo(i)}
                                        className={`h-2 rounded-full transition-all duration-300 ${i === activeSlide ? 'w-8 bg-accent-orange' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Right: Food image */}
                        <div className="flex-1 flex items-center justify-center relative" key={`img-${activeSlide}`}>
                            <div className="absolute inset-0 bg-accent-orange/15 blur-3xl rounded-full scale-75 pointer-events-none" />
                            <img
                                src={slide.image}
                                alt="Beef Smash Burger"
                                className="relative z-10 w-full max-w-sm md:max-w-md lg:max-w-lg object-contain drop-shadow-2xl animate-fade-in-up"
                                style={{ filter: 'drop-shadow(0 30px 50px rgba(255,107,53,0.25))' }}
                                onError={(e) => { e.target.style.opacity = '0.3' }}
                            />
                            {/* Floating label */}
                            <div className="absolute bottom-6 right-4 bg-bg-card/90 backdrop-blur border border-accent-orange/30 rounded-2xl px-4 py-3 shadow-xl animate-float">
                                <p className="text-[10px] uppercase tracking-widest text-text-muted font-bold">Premium Quality</p>
                                <p className="text-sm font-bold text-text-primary">100% Angus Beef</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats strip — BurgerLab style */}
            <div className="border-t border-white/5 bg-bg-secondary/80 backdrop-blur-sm py-5 relative z-10 shrink-0">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        {[
                            { value: '100%', label: 'Angus Beef' },
                            { value: '0%', label: 'Frozen Ingredients' },
                            { value: '450°F', label: 'Grill Temp' },
                            { value: '5★', label: 'Customer Rating' },
                        ].map((stat, i) => (
                            <div key={i} className="px-4 border-r border-white/5 last:border-0">
                                <p className="text-2xl font-black font-outfit text-accent-orange">{stat.value}</p>
                                <p className="text-xs text-text-muted uppercase tracking-wider font-semibold">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
