import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import whitebg from '../assets/bg-1.jpg'


export function Hero() {
    const { theme } = useTheme()
    const [screenSize, setScreenSize] = useState('desktop')

    // Handle responsive screen size
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setScreenSize('mobile')
            } else if (window.innerWidth < 1024) {
                setScreenSize('tablet')
            } else {
                setScreenSize('desktop')
            }
        }

        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    // Get responsive background size
    const getBackgroundSize = () => {
        if (screenSize === 'mobile') return 'contain'
        return 'cover'
    }

    // Fix: Proper image handling for both themes
    const bgImage = theme === 'light'
        ? whitebg  // For light theme - use imported image directly
        : 'url("https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Sri_Lanka_-_029_-_Mask_shop_in_Ambalangoda.jpg/1280px-Sri_Lanka_-_029_-_Mask_shop_in_Ambalangoda.jpg")'

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Parallax Background */}
            <div
                className="absolute inset-0 bg-center bg-fixed"
                style={{
                    backgroundImage: theme === 'light'
                        ? `url(${bgImage})`
                        : bgImage,
                    backgroundSize: getBackgroundSize(),
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                }}
            />

            {/* Overlay - Updated with direct hex colors */}
            <div
                className={`absolute inset-0 ${theme === 'light'
                        ? 'bg-[#F2E6CE]/40 mix-blend-multiply'
                        : 'bg-[#0A0705]/80'
                    }`}
            />

            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                {theme === 'light' && <div className="newspaper-rule mb-10" />}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    {/* Sinhala decorative text above heading */}
                    <p className={`font-sinhala text-lg md:text-2xl tracking-wider mb-4 opacity-70 ${theme === 'light' ? 'text-[#3B2507]' : 'text-[#C0C0C0]'
                        }`}>
                        දසරථ ස්වර්ණාභරණ
                    </p>

                    <h1 className={`text-5xl md:text-7xl lg:text-9xl tracking-widest mb-4 leading-tight font-cheelaved uppercase ${theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'
                        }`}>
                        DASARATHA <br />
                        <span className="text-gold-500 text-4xl md:text-6xl lg:text-8xl">
                            JEWELS
                        </span>
                    </h1>

                    {/* Sinhala subtitle */}
                    <p className={`font-sinhala text-base md:text-xl tracking-wider mb-6 opacity-60 ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
                        }`}>
                        රන් රිදී ආභරණ සහ ස්වර්ණාභරණ
                    </p>
                </motion.div>

                {theme === 'light' && <div className="newspaper-rule mt-6 mb-8" />}
                {theme === 'dark' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="w-24 h-px bg-gold-500 mx-auto mb-8"
                    />
                )}

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                    className={`tracking-widest text-sm md:text-lg max-w-2xl mx-auto uppercase leading-relaxed ${theme === 'light'
                            ? 'text-[#5C3D1E] font-bold'
                            : 'text-[#C0C0C0]'
                        }`}
                >
                    Traditional craftsmanship meets contemporary elegance.{' '}
                    <br className="hidden md:block" />
                    Bespoke jewelry designed for eternity.
                </motion.p>
            </div>
        </section>
    )
}