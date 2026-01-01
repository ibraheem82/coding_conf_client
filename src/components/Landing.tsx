import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="w-full max-w-6xl mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center py-12 md:py-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-sm font-medium tracking-wide">
                        Jan 31, 2025 • Austin, TX
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-neutral-0 leading-tight tracking-tight">
                        The Future of <br className="hidden md:block" />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-500">Creative Coding</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-neutral-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Join 5,000+ developers, designers, and visionaries for a day of inspiration, networking, and code.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full mb-20">
                        <button
                            onClick={() => navigate('/generate')}
                            className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 hover:shadow-orange-500/40 hover:shadow-2xl text-neutral-900 font-extrabold py-4 px-10 rounded-2xl transition-all text-lg transform hover:-translate-y-1"
                        >
                            Get Your Ticket
                        </button>
                        <button
                            onClick={() => navigate('/retrieve')}
                            className="w-full sm:w-auto bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 text-neutral-0 font-bold py-4 px-10 rounded-2xl transition-all text-lg backdrop-blur-sm"
                        >
                            Retrieve Ticket
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Stats/Features Grid */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
            >
                {[
                    { number: "30+", label: "World-Class Speakers", desc: "Learn from the industry's best minds." },
                    { number: "12", label: "Workshops", desc: "Hands-on sessions to level up your skills." },
                    { number: "∞", label: "Networking", desc: "Connect with a global community." }
                ].map((stat, i) => (
                    <div key={i} className="bg-neutral-900/40 border border-white/5 p-8 rounded-3xl backdrop-blur-sm hover:bg-neutral-800/40 transition-colors">
                        <div className="text-4xl font-bold text-orange-500 mb-2">{stat.number}</div>
                        <div className="text-xl font-bold text-neutral-100 mb-2">{stat.label}</div>
                        <p className="text-neutral-400">{stat.desc}</p>
                    </div>
                ))}
            </motion.div>

            {/* Speakers Teaser */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-center mb-20"
            >
                <h2 className="text-2xl font-bold mb-8">Featured Speakers</h2>
                <div className="flex justify-center gap-4 flex-wrap">
                    {/* Mock Avatars */}
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="w-16 h-16 rounded-full bg-neutral-800 border-2 border-neutral-700 bg-[url('/assets/images/image-avatar.jpg')] bg-cover opacity-70 grayscale hover:grayscale-0 hover:scale-110 transition-all cursor-pointer"></div>
                    ))}
                </div>
            </motion.div>

        </div>
    );
};
