import { useState } from 'react';
import { submitReview } from '../firebase/reviews';

function Testimonials({ user, profile }) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({ name: '', text: '' });
    const [feedback, setFeedback] = useState({ message: '', type: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.text.trim()) return;

        setIsSubmitting(true);
        const reviewData = {
            author: formData.name || (user ? (profile?.name || user.displayName) : 'Guest'),
            text: formData.text,
            userId: user?.uid || null,
            stars: 5, // Default for now
            isApproved: false // Requires moderation
        };

        const { error } = await submitReview(reviewData);
        setIsSubmitting(false);

        if (error) {
            if (error.includes('permission-denied') || error.includes('insufficient permissions')) {
                setFeedback({ message: '❌ Please log in to leave a shoutout!', type: 'error' });
            } else {
                setFeedback({ message: 'Error: ' + error, type: 'error' });
            }
        } else {
            setFeedback({ message: '🔥 Shoutout received! It will show up after a quick check.', type: 'success' });
            setFormData({ name: '', text: '' });
            setTimeout(() => {
                setFeedback({ message: '', type: '' });
            }, 3000);
        }
    };

    return (
        <section id="testimonials" className="section bg-bg-primary relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-orange/5 rounded-full blur-[150px] pointer-events-none"></div>

            <div className="container-custom relative z-10">
                <div className="text-center">
                    <span className="text-accent-orange font-bold tracking-wider uppercase mb-4 block">Word on the Street</span>
                    <h2 className="section-title">What Our <span className="text-accent-orange font-outfit">Fans Say</span></h2>

                    <div className="max-w-2xl mx-auto mt-12 animate-fade-in">
                        <form onSubmit={handleSubmit} className="glass-card text-left space-y-6">
                            <h3 className="text-2xl font-bold mb-6">Leave a Review</h3>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-text-muted uppercase tracking-widest ml-1">Your Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Enter your name"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-orange transition-all placeholder:text-text-muted/50"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-text-muted uppercase tracking-widest ml-1">The Vibe</label>
                                <textarea
                                    required
                                    rows="4"
                                    value={formData.text}
                                    onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                                    placeholder="Tell us about your smash experience..."
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-orange transition-all placeholder:text-text-muted/50 resize-none"
                                ></textarea>
                            </div>

                            {feedback.message && (
                                <p className={`text-center font-bold animate-bounce ${feedback.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                                    {feedback.message}
                                </p>
                            )}

                            <div className="flex gap-4">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="btn btn-primary flex-grow py-4 disabled:opacity-50"
                                >
                                    {isSubmitting ? 'Sending...' : 'Submit Review 🚀'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ name: '', text: '' })}
                                    className="btn btn-secondary py-4"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
