import { useState } from 'react'
import { sendMessage } from '../firebase/messages'

function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [feedback, setFeedback] = useState({ message: '', type: '' })

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formData.message.trim()) return

        setIsSubmitting(true)
        const { error } = await sendMessage({
            name: formData.name || 'Anonymous',
            email: formData.email || 'N/A',
            message: formData.message,
            phone: 'N/A' // Added to match Admin panel expectation
        })

        setIsSubmitting(false)
        if (error) {
            setFeedback({ message: '❌ Error: ' + error, type: 'error' })
        } else {
            setFeedback({ message: '🚀 Message sent! We\'ll get back to you soon.', type: 'success' })
            setFormData({ name: '', email: '', message: '' })
            setTimeout(() => setFeedback({ message: '', type: '' }), 5000)
        }
    }

    return (
        <section id="contact" className="section bg-bg-primary relative overflow-hidden">
            {/* Decorative Gradients */}
            <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-accent-orange/5 blur-[100px] rounded-l-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-accent-red/5 blur-[100px] rounded-r-full pointer-events-none"></div>

            <div className="container-custom relative z-10">
                <div className="max-w-4xl mx-auto bg-bg-card/30 backdrop-blur-xl border border-white/5 rounded-3xl p-6 md:p-12 glass-modal">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl mb-4">
                            Contact <span className="text-gradient">Us</span>
                        </h2>
                        <p className="text-text-muted text-lg">Please fill the form and our team will be in touch with you as soon as possible.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-text-muted uppercase tracking-widest ml-1">Your Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-orange transition-all placeholder:text-text-muted/50"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-text-muted uppercase tracking-widest ml-1">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="your@email.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-orange transition-all placeholder:text-text-muted/50"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-text-muted uppercase tracking-widest ml-1">The Message</label>
                            <textarea
                                required
                                rows="4"
                                placeholder="Tell us what's on your mind..."
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-orange transition-all placeholder:text-text-muted/50 resize-none text-white"
                            ></textarea>
                        </div>

                        {feedback.message && (
                            <p className={`text-center font-bold ${feedback.type === 'success' ? 'text-green-500' : 'text-accent-red'}`}>
                                {feedback.message}
                            </p>
                        )}

                        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full py-5 text-xl disabled:opacity-50">
                            {isSubmitting ? 'Sending...' : 'Send Message 🚀'}
                        </button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <p className="text-accent-orange font-bold uppercase text-xs tracking-widest mb-1">Find Us</p>
                            <p className="text-sm">123 Smash Street, Burger City</p>
                        </div>
                        <div>
                            <p className="text-accent-orange font-bold uppercase text-xs tracking-widest mb-1">Call Us</p>
                            <p className="text-sm">+1 (555) 123-4567</p>
                        </div>
                        <div>
                            <p className="text-accent-orange font-bold uppercase text-xs tracking-widest mb-1">Hours</p>
                            <p className="text-sm">Mon-Sun: 11am - 11pm</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
