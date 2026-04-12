import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const { theme, toggleTheme } = useTheme()
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])
    const navLinks = [
        {
            name: 'ABOUT',
            href: '#about',
        },
        {
            name: 'COLLECTIONS',
            href: '#collections',
        },
        {
            name: 'CONTACT',
            href: '#contact',
        },
    ]
    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? (theme === 'light' ? 'bg-brown-900/95 backdrop-blur-md py-4 shadow-lg border-b border-brown-700' : 'bg-brown-900/95 backdrop-blur-md py-4 shadow-lg') : 'bg-transparent py-6'}`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
                <a
                    href="#"
                    className={` rounded-lg p-2 mt-[-10px] text-xl md:text-2xl font-bold uppercase font-cheelaved tracking-widest ${theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'} ${isScrolled ? (theme === 'light' ? 'bg-transparent' : 'bg-transparent') : (theme === 'light' ? 'bg-[#FFEDCE]/50 hover:bg-transparent hover:transition-colors' : 'bg-transparent')}`}
                >
                    Dasaratha <span className="text-gold-500">Jewelry</span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-12">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`group relative font-cheelaved tracking-widest text-sm transition-colors duration-300 uppercase ${theme === 'light'
                                    ? 'text-[#2A1A0A] hover:text-[#8B1A1A]'
                                    : 'text-[#D4D4D8] hover:text-[#E85D3A]'
                                }`}
                        >
                            {link.name}
                            {/* Underline effect - left to right on hover */}
                            <span className={`absolute bottom-0 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${theme === 'light' ? 'bg-[#8B1A1A]' : 'bg-[#E85D3A]'
                                }`} />
                        </a>
                    ))}

                    <button
                        onClick={toggleTheme}
                        className={`transition-colors duration-300 p-2 rounded-lg ${theme === 'light'
                            ? 'text-[#2A1A0A] hover:bg-[#D4C4A0] '
                            : 'text-[#D4D4D8] hover:text-[#E85D3A] hover:bg-[#1E1209]/50'
                            }`}
                        aria-label="Toggle theme"
                    >
                        <motion.div
                            initial={false}
                            animate={{
                                rotate: theme === 'dark' ? 0 : 180,
                            }}
                            transition={{
                                duration: 0.5,
                                ease: 'easeInOut',
                            }}
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </motion.div>
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden flex items-center space-x-4">
                    <button
                        onClick={toggleTheme}
                        className={`p-2 ${theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'}`}
                        aria-label="Toggle theme"
                    >
                        <motion.div
                            initial={false}
                            animate={{
                                rotate: theme === 'dark' ? 0 : 180,
                            }}
                            transition={{
                                duration: 0.5,
                                ease: 'easeInOut',
                            }}
                        >
                            {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
                        </motion.div>
                    </button>
                    <button
                        className={theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: -20,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            y: -20,
                        }}
                        className={`absolute top-full left-0 w-full shadow-xl md:hidden ${theme === 'light'
                            ? 'bg-[#F2E6CE] border-t border-b border-[#D4C4A0]'
                            : 'bg-[#0A0705] border-t border-b border-[#1E1209]'
                            }`}
                    >
                        <div className="flex flex-col py-6 px-6 space-y-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`font-cheelaved tracking-widest text-sm transition-colors duration-300 uppercase ${theme === 'light'
                                        ? 'text-[#2A1A0A] hover:text-[#8B1A1A]'
                                        : 'text-[#D4D4D8] hover:text-[#E85D3A]'
                                        }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}
