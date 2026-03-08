function About() {
    const stats = [
        { value: '15+', label: 'Secret Spices' },
        { value: '450°F', label: 'Grill Temperature' },
        { value: '0%', label: 'Frozen Ingredients' },
        { value: '100%', label: 'Obsession' },
    ]

    const pillars = [
        {
            icon: '🥩',
            title: 'Premium Angus Beef',
            desc: 'Fresh-never-frozen. Sourced daily from local farms for maximum flavour.'
        },
        {
            icon: '🔥',
            title: 'The Smash Technique',
            desc: 'We smash each patty at 450°F to maximise the Maillard reaction for that signature lacey edge.'
        },
        {
            icon: '🧀',
            title: 'Signature Sauce',
            desc: 'Our secret Smash Sauce recipe — developed over hundreds of test batches.'
        },
    ]

    return (
        <section id="about" className="bg-bg-secondary relative overflow-hidden">
            {/* Top orange accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-accent-orange to-transparent" />

            {/* Background watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <span className="text-[14vw] font-black text-white/[0.03] font-outfit tracking-tight whitespace-nowrap">
                    BEEF SMASH
                </span>
            </div>

            <div className="container-custom py-24 relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-accent-orange font-bold tracking-widest uppercase text-sm mb-2 block">Our Origin Story</span>
                    <h2 className="text-4xl md:text-6xl mb-4">
                        The Quest for the <span className="text-gradient">Perfect Crust</span>
                    </h2>
                    <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
                        It started with a simple belief: a burger shouldn't just be meat in a bun.
                        It should be a masterpiece of textures — charred edges, melted cheese, and a sauce that brings it all together.
                    </p>
                </div>

                {/* Stats row — BurgerLab style */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mb-16 border border-white/8 rounded-2xl overflow-hidden">
                    {stats.map((s, i) => (
                        <div
                            key={i}
                            className="flex flex-col items-center justify-center py-8 px-4 text-center border-r border-white/8 last:border-0 bg-bg-card/40 hover:bg-accent-orange/5 transition-colors duration-300"
                        >
                            <p className="text-3xl md:text-4xl font-black text-accent-orange font-outfit mb-1">{s.value}</p>
                            <p className="text-xs text-text-muted uppercase tracking-widest font-semibold">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Two-column layout */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Image side */}
                    <div className="w-full lg:w-5/12 relative group">
                        <div className="absolute inset-0 bg-accent-orange/15 blur-3xl rounded-full scale-75 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                        <div className="relative z-10 rounded-2xl overflow-hidden border border-white/8 shadow-2xl">
                            <img
                                src="/hero_burger_1769985453618.png"
                                alt="Our Process"
                                className="w-full h-auto transform transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Badge overlay */}
                            <div className="absolute bottom-5 left-5 bg-accent-orange text-white p-3 rounded-xl shadow-xl flex items-center gap-3">
                                <span className="text-2xl">🥩</span>
                                <div>
                                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/75">Premium Quality</p>
                                    <p className="font-bold text-sm">100% Angus Beef</p>
                                </div>
                            </div>
                        </div>
                        {/* Corner accents */}
                        <div className="absolute -top-4 -right-4 w-20 h-20 border-t-4 border-r-4 border-accent-orange rounded-tr-2xl" />
                        <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-4 border-l-4 border-accent-orange rounded-bl-2xl" />
                    </div>

                    {/* Pillars side */}
                    <div className="w-full lg:w-7/12 space-y-6">
                        {pillars.map((p, i) => (
                            <div
                                key={i}
                                className="flex items-start gap-5 p-5 rounded-2xl bg-bg-card/50 border border-white/5 hover:border-accent-orange/20 transition-all duration-300 hover:bg-accent-orange/5 group"
                            >
                                <div className="w-12 h-12 shrink-0 rounded-xl bg-accent-orange/15 flex items-center justify-center text-2xl group-hover:bg-accent-orange/25 transition-colors">
                                    {p.icon}
                                </div>
                                <div>
                                    <h4 className="font-bold text-text-primary mb-1 font-outfit text-lg">{p.title}</h4>
                                    <p className="text-text-muted text-sm leading-relaxed">{p.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
