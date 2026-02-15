import { useState } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Navbar from './components/Navbar'

import CinematicIcons from './components/CinematicIcons'

function App() {
    return (
        <div className="min-h-screen bg-cinematic-black text-cinematic-white selection:bg-cinematic-gold selection:text-black">
            <CinematicIcons />
            <Navbar />
            <Hero />
            <About />
            <Portfolio />
            <Contact />

            <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/10">
                <p>&copy; {new Date().getFullYear()} Kishor Ram. All rights reserved.</p>
            </footer>
        </div>
    )
}

export default App
