import { motion } from 'framer-motion';
import { Film, Menu, X } from 'lucide-react';
import { useState } from 'react';
import logo from '/logo.jpg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'Home', href: '#' },
        { name: 'About', href: '#about' },
        { name: 'Portfolio', href: '#portfolio' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className="fixed w-full z-50 top-0 left-0 px-6 py-4 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* ... (inside component) */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex items-center gap-2"
                >
                    <img src={logo} alt="Kishor Ram" className="h-12 w-12 object-cover rounded-full border-2 border-cinematic-gold/50" />
                </motion.div>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-8">
                    {links.map((link, index) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                            className="text-gray-300 hover:text-cinematic-gold text-sm uppercase tracking-widest transition-colors duration-300"
                        >
                            {link.name}
                        </motion.a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/95 z-40 flex flex-col items-center justify-center gap-8 md:hidden"
                >
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-2xl font-serif text-white hover:text-cinematic-gold transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
