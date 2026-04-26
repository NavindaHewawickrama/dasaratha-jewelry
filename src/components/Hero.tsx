// import { useState, useEffect } from 'react'
// import { motion } from 'framer-motion'
// import { useTheme } from '../context/ThemeContext'
// import whitebg from '../assets/bg-1.jpg'


// export function Hero() {
//     const { theme } = useTheme()
//     const [screenSize, setScreenSize] = useState('desktop')

//     // Handle responsive screen size
//     useEffect(() => {
//         const handleResize = () => {
//             if (window.innerWidth < 768) {
//                 setScreenSize('mobile')
//             } else if (window.innerWidth < 1024) {
//                 setScreenSize('tablet')
//             } else {
//                 setScreenSize('desktop')
//             }
//         }

//         handleResize()
//         window.addEventListener('resize', handleResize)
//         return () => window.removeEventListener('resize', handleResize)
//     }, [])

//     // Get responsive background size
//     const getBackgroundSize = () => {
//         if (screenSize === 'mobile') return 'contain'
//         return 'cover'
//     }

//     // Fix: Proper image handling for both themes
//     const bgImage = theme === 'light'
//         ? whitebg  // For light theme - use imported image directly
//         : 'url("https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Sri_Lanka_-_029_-_Mask_shop_in_Ambalangoda.jpg/1280px-Sri_Lanka_-_029_-_Mask_shop_in_Ambalangoda.jpg")'

//     return (
//         <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
//             {/* Parallax Background */}
//             <div
//                 className="absolute inset-0 bg-center bg-fixed"
//                 style={{
//                     backgroundImage: theme === 'light'
//                         ? `url(${bgImage})`
//                         : bgImage,
//                     backgroundSize: getBackgroundSize(),
//                     backgroundPosition: 'center',
//                     backgroundRepeat: 'no-repeat',
//                 }}
//             />

//             {/* Overlay - Updated with direct hex colors */}
//             <div
//                 className={`absolute inset-0 ${theme === 'light'
//                         ? 'bg-[#F2E6CE]/40 mix-blend-multiply'
//                         : 'bg-[#0A0705]/80'
//                     }`}
//             />

//             <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
//                 {theme === 'light' && <div className="newspaper-rule mb-10" />}

//                 <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 1, delay: 0.2 }}
//                 >
//                     {/* Sinhala decorative text above heading */}
//                     <p className={`font-sinhala text-lg md:text-2xl tracking-wider mb-4 opacity-70 ${theme === 'light' ? 'text-[#3B2507]' : 'text-[#C0C0C0]'
//                         }`}>
//                         දසරථ ස්වර්ණාභරණ
//                     </p>

//                     <h1 className={`text-5xl md:text-7xl lg:text-9xl tracking-widest mb-4 leading-tight font-cheelaved uppercase ${theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'
//                         }`}>
//                         DASARATHA <br />
//                         <span className="text-gold-500 text-4xl md:text-6xl lg:text-8xl">
//                             JEWELS
//                         </span>
//                     </h1>

//                     {/* Sinhala subtitle */}
//                     <p className={`font-sinhala text-base md:text-xl tracking-wider mb-6 opacity-60 ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
//                         }`}>
//                         රන් රිදී ආභරණ සහ ස්වර්ණාභරණ
//                     </p>
//                 </motion.div>

//                 {theme === 'light' && <div className="newspaper-rule mt-6 mb-8" />}
//                 {theme === 'dark' && (
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ duration: 1, delay: 0.8 }}
//                         className="w-24 h-px bg-gold-500 mx-auto mb-8"
//                     />
//                 )}

//                 <motion.p
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 1, delay: 1 }}
//                     className={`tracking-widest text-sm md:text-lg max-w-2xl mx-auto uppercase leading-relaxed ${theme === 'light'
//                             ? 'text-[#5C3D1E] font-bold'
//                             : 'text-[#C0C0C0]'
//                         }`}
//                 >
//                     Traditional craftsmanship meets contemporary elegance.{' '}
//                     <br className="hidden md:block" />
//                     Bespoke jewelry designed for eternity.
//                 </motion.p>
//             </div>
//         </section>
//     )
// }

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
            if (window.innerWidth < 640) {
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

    // Responsive background handling
    const getBackgroundSize = () => {
        if (screenSize === 'mobile') return 'contain'
        if (screenSize === 'tablet') return 'cover'
        return 'cover'
    }

    // Responsive glass card styles
    const getGlassPadding = () => {
        if (screenSize === 'mobile') return 'p-4 md:p-6'
        if (screenSize === 'tablet') return 'p-6 md:p-8'
        return 'p-8 md:p-12'
    }

    const getHeadingSize = () => {
        if (screenSize === 'mobile') return 'text-4xl'
        if (screenSize === 'tablet') return 'text-5xl md:text-6xl'
        return 'text-5xl md:text-7xl lg:text-9xl'
    }

    const getJewelsSize = () => {
        if (screenSize === 'mobile') return 'text-3xl'
        if (screenSize === 'tablet') return 'text-4xl md:text-5xl'
        return 'text-4xl md:text-6xl lg:text-8xl'
    }

    const bgImage = theme === 'light'
        ? whitebg
        : 'url("https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Sri_Lanka_-_029_-_Mask_shop_in_Ambalangoda.jpg/1280px-Sri_Lanka_-_029_-_Mask_shop_in_Ambalangoda.jpg")'

    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-10">
            {/* Parallax Background - Responsive */}
            <div
                className="absolute inset-0 bg-center"
                style={{
                    backgroundImage: theme === 'light' ? `url(${bgImage})` : bgImage,
                    backgroundSize: getBackgroundSize(),
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundAttachment: screenSize === 'mobile' ? 'scroll' : 'fixed',
                }}
            />

            {/* Glass Morphism Overlay - Responsive blur */}
            <div
                className={`absolute inset-0 ${screenSize === 'mobile' ? 'backdrop-blur-[2px]' : 'backdrop-blur-sm'
                    } ${theme === 'light'
                        ? 'bg-white/20'
                        : 'bg-black/40'
                    }`}
            />

            {/* Responsive Glass Card Container */}
            <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className={`${getGlassPadding()} rounded-xl sm:rounded-2xl backdrop-blur-md transition-all duration-300 ${theme === 'light'
                            ? 'bg-white/30 border border-white/40 shadow-xl'
                            : 'bg-black/30 border border-gold-500/20 shadow-xl'
                        }`}
                    style={{
                        boxShadow: theme === 'light'
                            ? '0 8px 32px 0 rgba(31, 38, 135, 0.15)'
                            : '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
                    }}
                >
                    {/* Sinhala decorative text - Responsive */}
                    <p className={`font-sinhala tracking-wider mb-3 sm:mb-4 ${screenSize === 'mobile' ? 'text-base' : 'text-lg md:text-2xl'
                        } ${theme === 'light'
                            ? 'text-[#3B2507] drop-shadow-sm'
                            : 'text-[#C0C0C0]'
                        }`}>
                        දසරථ ස්වර්ණාභරණ
                    </p>

                    {/* Main Heading - Responsive */}
                    <h1 className={`${getHeadingSize()} tracking-widest mb-3 sm:mb-4 leading-tight font-cheelaved uppercase ${theme === 'light'
                            ? 'text-[#2A1A0A] drop-shadow-md'
                            : 'text-[#D4D4D8]'
                        }`}>
                        DASARATHA <br />
                        <span className={`text-gold-500 ${getJewelsSize()} drop-shadow-lg`}>
                            JEWELS
                        </span>
                    </h1>

                    {/* Sinhala subtitle - Responsive */}
                    <p className={`font-sinhala tracking-wider mb-4 sm:mb-6 ${screenSize === 'mobile' ? 'text-sm' : 'text-base md:text-xl'
                        } ${theme === 'light'
                            ? 'text-[#5C3D1E]'
                            : 'text-[#A8A8A8]'
                        }`}>
                        රන් රිදී ආභරණ සහ ස්වර්ණාභරණ
                    </p>

                    {/* Unified divider - Same for both themes now */}
                    <div className={`${screenSize === 'mobile' ? 'w-12' : 'w-24'} h-px ${theme === 'light' ? 'bg-[#D4C4A0]' : 'bg-gold-500'
                        } mx-auto my-4 sm:my-6`} />

                    {/* Description - Responsive */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1 }}
                        className={`tracking-widest max-w-2xl mx-auto uppercase leading-relaxed ${screenSize === 'mobile'
                                ? 'text-[10px] sm:text-xs'
                                : 'text-sm md:text-base lg:text-lg'
                            } ${theme === 'light'
                                ? 'text-[#5C3D1E] font-bold'
                                : 'text-[#C0C0C0]'
                            }`}
                    >
                        Traditional craftsmanship meets contemporary elegance.
                        <br className="hidden sm:block" />
                        Bespoke jewelry designed for eternity.
                    </motion.p>
                </motion.div>
            </div>

            {/* Decorative glass blur elements - Hidden on mobile for performance */}
            {screenSize !== 'mobile' && (
                <>
                    <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
                </>
            )}
        </section>
    )
}