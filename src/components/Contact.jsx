import { motion } from 'framer-motion';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-black relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-cinematic-gold/5 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Let's Create.</h2>
                    <p className="text-gray-400 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto">
                        Ready to bring your vision to life? Whether it's a script, a shoot, or the final cut, I'm here to collaborate.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16">
                        <a
                            href="tel:9390538534"
                            className="group flex items-center gap-4 p-6 border border-white/10 hover:border-cinematic-gold/50 bg-white/5 hover:bg-cinematic-gold/10 transition-all duration-300 w-full md:w-auto min-w-[280px]"
                        >
                            <div className="p-3 bg-cinematic-gold/20 rounded-full text-cinematic-gold group-hover:bg-cinematic-gold group-hover:text-black transition-colors">
                                <Phone size={24} />
                            </div>
                            <div className="text-left">
                                <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Call Me</span>
                                <span className="text-xl text-white font-serif">9390538534</span>
                            </div>
                            <ArrowUpRight className="ml-auto text-gray-500 group-hover:text-cinematic-gold group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        </a>

                        <a
                            href="mailto:singavramkishor7@gmail.com"
                            className="group flex items-center gap-4 p-6 border border-white/10 hover:border-cinematic-gold/50 bg-white/5 hover:bg-cinematic-gold/10 transition-all duration-300 w-full md:w-auto min-w-[280px]"
                        >
                            <div className="p-3 bg-cinematic-gold/20 rounded-full text-cinematic-gold group-hover:bg-cinematic-gold group-hover:text-black transition-colors">
                                <Mail size={24} />
                            </div>
                            <div className="text-left">
                                <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Email Me</span>
                                <span className="text-xl text-white font-serif">singavramkishor7@gmail.com</span>
                            </div>
                            <ArrowUpRight className="ml-auto text-gray-500 group-hover:text-cinematic-gold group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </motion.div>
            </div>

            <div className="text-center mt-12 pb-8">
                <span className="text-cinematic-gold/30 text-xs tracking-[0.5em] uppercase font-light">
                    Designed for Cinema
                </span>
            </div>
        </section>
    );
};

export default Contact;
