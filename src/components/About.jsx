import { motion } from 'framer-motion';
import { Camera, PenTool, Edit, MonitorPlay, Clapperboard, Video } from 'lucide-react';

const SkillCard = ({ icon: Icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.6 }}
        className="bg-zinc-900/50 p-6 border border-white/5 hover:border-cinematic-gold/30 transition-all duration-300 group"
    >
        <div className="mb-4 text-cinematic-gold group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-serif font-bold mb-2 text-white">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
);

const About = () => {
    return (
        <section id="about" className="py-20 px-6 bg-black relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-16 items-start">
                    {/* Bio Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:w-1/2"
                    >
                        <h4 className="text-cinematic-gold uppercase tracking-widest text-sm mb-2">The Vision</h4>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                            Crafting Stories <br /> Through The Lens
                        </h2>
                        <p className="text-gray-400 leading-relaxed mb-6 font-light">
                            With a passion for narrative depth and visual storytelling, I operate at the intersection of direction, writing, and editing. My work is driven by emotion, rhythm, and the cinematic experience.
                        </p>
                        <p className="text-gray-400 leading-relaxed font-light">
                            Based in [Location], I have brought 3 short films to release and contributed to 8 others, refining my craft with every frame.
                        </p>

                        <div className="mt-8 flex gap-8">
                            <div>
                                <span className="block text-4xl font-serif text-white font-bold">3</span>
                                <span className="text-xs text-gray-500 uppercase tracking-widest">Released Films</span>
                            </div>
                            <div>
                                <span className="block text-4xl font-serif text-white font-bold">8</span>
                                <span className="text-xs text-gray-500 uppercase tracking-widest">Collaborations</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Skills Grid */}
                    <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <SkillCard
                            icon={Clapperboard}
                            title="Direction"
                            description="Visualizing the script and guiding performance to create compelling narratives."
                            delay={0.2}
                        />
                        <SkillCard
                            icon={PenTool}
                            title="Writing"
                            description="Crafting screenplays with strong structure, dialogue, and character arcs."
                            delay={0.3}
                        />
                        <SkillCard
                            icon={Edit}
                            title="Editing"
                            description="Mastery in Premiere Pro and FCP to pace the story perfectly."
                            delay={0.4}
                        />
                        <SkillCard
                            icon={MonitorPlay}
                            title="Visual Design"
                            description="Creating posters and assets using Photoshop and Illustrator."
                            delay={0.5}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
