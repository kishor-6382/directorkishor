import { motion } from 'framer-motion';
import { Play, Film } from 'lucide-react';

const PortfolioItem = ({ title, role, year, category, image, link, delay }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.02 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        className="group relative overflow-hidden rounded-sm cursor-pointer"
    >
        <a href={link} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
            <div className="aspect-video bg-zinc-800 relative">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500 z-10"></div>
                {image ? (
                    <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                ) : (
                    <div className="flex items-center justify-center h-full text-zinc-700">
                        <Film size={48} />
                    </div>
                )}

                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-300 z-20">
                    <span className="text-cinematic-gold text-xs uppercase tracking-widest mb-1 block">{category} • {year}</span>
                    <h3 className="text-2xl font-serif text-white font-bold mb-1">{title}</h3>
                    <p className="text-gray-400 text-sm">{role}</p>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                    <div className="w-16 h-16 rounded-full bg-cinematic-gold/90 flex items-center justify-center text-black shadow-[0_0_30px_rgba(212,175,55,0.4)] transform scale-50 group-hover:scale-100 transition-transform duration-300">
                        <Play fill="currentColor" className="ml-1" />
                    </div>
                </div>
            </div>
        </a>
    </motion.div>
);

const Portfolio = () => {
    // Placeholder data based on user request
    const releasedFilms = [
        {
            title: "Dejavu",
            role: "Director & Editor",
            year: "2024",
            category: "Short Film",
            link: "https://youtu.be/QnLSq4Wcvco?si=5j93JS6wxmnq6_aJ",
            image: "https://img.youtube.com/vi/QnLSq4Wcvco/maxresdefault.jpg"
        },
        {
            title: "Turning Point",
            role: "Director - Writer & Editor ",
            year: "2022",
            category: "Short Film",
            link: "https://youtu.be/ItCr6S4bPmQ?si=gN70qjE4jr9oGXq0",
            image: "https://img.youtube.com/vi/ItCr6S4bPmQ/maxresdefault.jpg"
        },
        {
            title: "Comedy Short",
            role: "Concept & Editor",
            year: "2022",
            category: "Short Film",
            link: "https://youtu.be/Ekaadx_7Y7s?si=QuONVvuo30pfoZyq",
            image: "https://img.youtube.com/vi/Ekaadx_7Y7s/maxresdefault.jpg"
        },
    ];

    const participatedFilms = [
        "Silent Steps (Assistant Director)",
        "Variables (Editor)",
        "The Loop (Assistant Editor)",
        "Canvas (Colorist)",
        "Echoes (Sound Design)",
        "Void (VFX Assistant)",
        "Fragments (Boom Operator)",
        "Reverie (Production Assistant)"
    ];

    return (
        <section id="portfolio" className="py-24 bg-cinematic-charcoal relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h4 className="text-cinematic-gold uppercase tracking-widest text-sm mb-2">Filmography</h4>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">Selected Works</h2>
                </motion.div>

                {/* Released Films */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    {releasedFilms.map((film, index) => (
                        <PortfolioItem key={index} {...film} delay={index * 0.2} />
                    ))}
                </div>

                {/* Participated Works - Clean List Style */}
                <div className="border-t border-white/10 pt-16">
                    <h3 className="text-2xl font-serif text-white/80 mb-8 text-center">Other Credits & Participation</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {participatedFilms.map((film, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * index }}
                                className="text-center p-4 border border-white/5 hover:border-cinematic-gold/20 transition-colors"
                            >
                                <span className="text-gray-400 font-light hover:text-cinematic-gold transition-colors cursor-default text-sm">
                                    {film}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
