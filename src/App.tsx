/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Palette, 
  Terminal, 
  MapPin,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from './lib/utils';
import { PERSONAL_INFO, SKILLS, PROJECTS } from './constants';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-surface-950 flex flex-col">
      {/* Navigation */}
      <nav 
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4",
          isScrolled ? "glass-morphism py-3" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-lg font-display font-bold text-white tracking-tighter"
          >
            FAHRI<span className="text-gray-600">.</span>M
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-[10px] uppercase tracking-[0.2em] font-medium text-gray-500 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href="#contact"
              className="bg-white hover:bg-gray-200 text-black px-6 py-2 rounded-none text-[10px] uppercase tracking-widest font-bold transition-all"
            >
              Contact
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-surface-950/95 pt-24 px-8 md:hidden"
        >
          <div className="flex flex-col space-y-6 items-center text-center">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-2xl font-display font-medium text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      )}

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section id="about" className="relative h-[85vh] flex items-center justify-center overflow-hidden px-6">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-zinc-900/40 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-zinc-800/20 rounded-full blur-[120px]" />
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="inline-block mb-12"
            >
              <span className="text-[10px] uppercase tracking-[0.5em] text-gray-500 font-medium">Developer & Designer</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-6xl md:text-8xl font-light mb-8 tracking-[ -0.05em] leading-[0.9]"
            >
              Fahri <span className="text-gray-600">Maulana</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-gray-500 text-base md:text-lg mb-12 max-w-xl mx-auto leading-relaxed font-light"
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap justify-center gap-6"
            >
              <a 
                href="#projects"
                className="group flex items-center gap-3 bg-white text-black px-10 py-4 rounded-none text-xs font-bold uppercase tracking-widest transition-all hover:bg-gray-200"
              >
                Selected Works
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-6">
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-all">
                  <Github size={18} />
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-all">
                  <Linkedin size={18} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <div className="text-[10px] uppercase tracking-[0.5em] text-gray-600 mb-4 font-bold">Capabilities</div>
              <h2 className="text-4xl font-light mb-4">Technical Proficiency</h2>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-900 border border-zinc-900"
            >
              {SKILLS.map((skill) => (
                <motion.div 
                  key={skill.name}
                  variants={itemVariants}
                  className="bg-surface-950 p-10 group hover:bg-zinc-900/50 transition-all duration-500"
                >
                  <div className="text-gray-700 mb-6 group-hover:text-white transition-colors duration-500">
                    {skill.category === 'Design' ? <Palette size={24} strokeWidth={1} /> : <Terminal size={24} strokeWidth={1} />}
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">{skill.name}</h3>
                  <div className="text-[9px] text-gray-600 uppercase tracking-[0.2em] font-bold">{skill.category}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 bg-surface-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
              <div>
                <div className="text-[10px] uppercase tracking-[0.5em] text-gray-600 mb-4 font-bold">Showcase</div>
                <h2 className="text-4xl font-light mb-4">Selected Work</h2>
              </div>
              <a href="#" className="text-[10px] uppercase font-bold tracking-[0.3em] text-gray-500 border-b border-zinc-800 pb-2 hover:text-white hover:border-white transition-all">
                All Projects
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group flex flex-col elegant-card h-full"
                >
                  <div className="relative overflow-hidden aspect-[4/3] border-b border-zinc-900">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    />
                    <div className="absolute top-4 right-4 text-[10px] uppercase tracking-widest bg-black/80 px-3 py-1 text-gray-400">
                      Case Study
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="text-[9px] uppercase tracking-widest text-gray-600 mb-4 font-bold flex gap-3">
                      {project.tech.slice(0, 2).map(t => <span key={t} className="border-r border-zinc-900 pr-3 last:border-0">{t}</span>)}
                    </div>
                    <h3 className="text-xl font-medium mb-3 text-white group-hover:text-gray-300 transition-colors">{project.title}</h3>
                    <p className="text-gray-500 text-sm mb-8 leading-relaxed line-clamp-2">{project.description}</p>
                    <div className="mt-auto pt-6 border-t border-zinc-900/50">
                      <a href={project.link} className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">
                        View Details <ExternalLink size={12} strokeWidth={3} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-7xl mx-auto border-t border-zinc-900 pt-32">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <div className="text-[10px] uppercase tracking-[0.5em] text-gray-600 mb-6 font-bold">Contact</div>
                <h2 className="text-5xl md:text-6xl font-light mb-8 leading-tight">Let's start <br/>a <span className="text-gray-600 italic">conversation</span>.</h2>
                <div className="flex items-center gap-4 text-gray-500 mb-12">
                   <div className="w-12 h-px bg-zinc-800" />
                   <span className="text-xs uppercase tracking-widest">{PERSONAL_INFO.location}</span>
                </div>
              </div>
              <div className="flex flex-col justify-end items-start md:items-end">
                <a 
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="group relative text-3xl md:text-4xl font-light text-white hover:text-gray-400 transition-colors inline-flex items-center gap-4"
                >
                  {PERSONAL_INFO.email}
                  <ChevronRight size={32} className="group-hover:translate-x-2 transition-transform" />
                </a>
                <div className="mt-12 flex gap-8">
                  <a href={PERSONAL_INFO.github} className="text-xs uppercase tracking-widest font-bold text-gray-600 hover:text-white transition-colors">GitHub</a>
                  <a href={PERSONAL_INFO.linkedin} className="text-xs uppercase tracking-widest font-bold text-gray-600 hover:text-white transition-colors">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-zinc-900 px-6 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-gray-600 text-[10px] uppercase tracking-widest font-bold">
            © {new Date().getFullYear()} — Fahri Maulana / Portfolio Vol. 1
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-gray-600">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Dribbble</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
