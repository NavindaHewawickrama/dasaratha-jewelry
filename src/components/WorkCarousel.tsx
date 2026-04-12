import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

interface WorkItem {
    id: string
    title: string
    image: string
}

interface WorkCarouselProps {
    category: string
    items: WorkItem[]
}

export function WorkCarousel({ category, items }: WorkCarouselProps) {
    const scrollRef = useRef<HTMLDivElement>(null)
    const { theme } = useTheme()

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef
            const scrollAmount = direction === 'left' ? -400 : 400
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
        }
    }

    return (
        <div className={`py-16 ${theme === 'light'
                ? 'border-b border-[#D4C4A0] border-dashed'
                : 'border-b border-brown-800'
            } last:border-0`}>
            <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-24">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`text-2xl md:text-4xl uppercase ${theme === 'light'
                                ? 'text-[#2A1A0A] font-cheelaved tracking-widest'
                                : 'text-[#D4D4D8] font-cheelaved tracking-superwide'
                            }`}
                    >
                        {category}
                    </motion.h3>

                    <div className="hidden md:flex space-x-3 mt-4 md:mt-0">
                        <button
                            onClick={() => scroll('left')}
                            className={`p-3 border transition-colors rounded-lg ${theme === 'light'
                                    ? 'border-[#D4C4A0] border-2 text-[#2A1A0A] hover:bg-[#E8D9B8] hover:text-[#8B1A1A]'
                                    : 'border-brown-700 text-silver-400 hover:text-gold-500 hover:border-gold-500'
                                }`}
                        >
                            <ChevronLeft size={22} />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            className={`p-3 border transition-colors rounded-lg ${theme === 'light'
                                    ? 'border-[#D4C4A0] border-2 text-[#2A1A0A] hover:bg-[#E8D9B8] hover:text-[#8B1A1A]'
                                    : 'border-brown-700 text-silver-400 hover:text-gold-500 hover:border-gold-500'
                                }`}
                        >
                            <ChevronRight size={22} />
                        </button>
                    </div>
                </div>

                <div className="relative">
                    <div
                        ref={scrollRef}
                        className="flex overflow-x-auto [scrollbar-width:none] scroll-smooth snap-x snap-mandatory no-scrollbar space-x-8 pb-8"
                    >
                        {items.map((item, index) => (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                key={item.id}
                                className="flex-none w-[280px] md:w-[380px] snap-center group"
                            >
                                <div className={`rounded-lg aspect-[4/5] overflow-hidden transition-all duration-500 ${theme === 'light'
                                        ? 'border-2 border-[#D4C4A0] p-2'
                                        : 'bg-brown-800 border-2 border-brown-700 group-hover:border-gold-500/50 p-4 md:p-6'
                                    }`}>
                                    <div className="w-full h-full relative overflow-hidden">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className={`w-full h-full rounded-lg object-cover transform group-hover:scale-105 transition-transform duration-1000 ${theme === 'light' ? 'sepia-img' : ''
                                                }`}
                                        />
                                        {theme === 'dark' && (
                                            <div className="absolute inset-0 bg-brown-900/20 group-hover:bg-transparent transition-colors duration-500" />
                                        )}
                                    </div>
                                </div>
                                <div className={`mt-5 text-center ${theme === 'light' ? 'border-b border-dashed border-[#D4C4A0] pb-4' : ''
                                    }`}>
                                    <h4 className={`uppercase ${theme === 'light'
                                            ? 'text-[#5C3D1E]  tracking-widest text-base'
                                            : 'text-silver-300  tracking-widest text-sm'
                                        }`}>
                                        {item.title}
                                    </h4>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}