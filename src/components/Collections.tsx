
import { WorkCarousel } from './WorkCarousel'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const collectionsData = [
  {
    category: 'Rings',
    items: [
      { id: 'r1', title: 'Eternity Band', image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800' },
      { id: 'r2', title: 'Sapphire Halo', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
      { id: 'r3', title: 'Vintage Solitaire', image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800' },
      { id: 'r4', title: 'Gold Signet', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
    ],
  },
  {
    category: 'Necklaces',
    items: [
      { id: 'n1', title: 'Pearl Drop', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
      { id: 'n2', title: 'Diamond Choker', image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800' },
      { id: 'n3', title: 'Gold Chain', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
      { id: 'n4', title: 'Emerald Pendant', image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800' },
    ],
  },
  {
    category: 'Desk and Table Designs',
    items: [
      { id: 'd1', title: 'Silver Chalice', image: 'https://images.unsplash.com/photo-1578681994506-b8f463449011?q=80&w=800' },
      { id: 'd2', title: 'Ornate Box', image: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?q=80&w=800' },
      { id: 'd3', title: 'Gold Inkwell', image: 'https://images.unsplash.com/photo-1578681994506-b8f463449011?q=80&w=800' },
    ],
  },
  {
    category: 'Bracelets',
    items: [
      { id: 'b1', title: 'Tennis Bracelet', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
      { id: 'b2', title: 'Cuff Bangle', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
      { id: 'b3', title: 'Charm Link', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
    ],
  },
  {
    category: 'Earrings',
    items: [
      { id: 'e1', title: 'Diamond Studs', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800' },
      { id: 'e2', title: 'Gold Hoops', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800' },
      { id: 'e3', title: 'Chandelier Drops', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800' },
    ],
  },
]

export function Collections() {
  const { theme } = useTheme()

  return (
    <section id="collections" className={`bg-black/20 py-24 relative z-10 ${theme === 'light' ? 'bg-transparent' : 'bg-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-16 text-center">
        {theme === 'light' && <div className="newspaper-rule mb-8" />}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className={`font-sinhala text-sm md:text-base tracking-wider mb-4 opacity-60 ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
            }`}>
            අපගේ නිර්මාණ
          </p>

          <h2 className={`text-5xl md:text-7xl mb-4 uppercase font-cheelaved tracking-widest ${theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'
            }`}>
            OUR <span className="text-gold-500">CRAFT</span>
          </h2>

          <p className={`font-sinhala text-sm md:text-base tracking-wider mt-2 opacity-60 ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
            }`}>
            සෑම නිර්මාණයක්ම අද්විතීයයි
          </p>
        </motion.div>

        {theme === 'light' ? (
          <div className="newspaper-rule mt-8" />
        ) : (
          <div className="w-24 h-px bg-gold-500 mx-auto mt-6" />
        )}
      </div>

      <div className="flex flex-col overflow-x-hidden overflow-y-hidden">
        {collectionsData.map((collection, index) => (
          <WorkCarousel
            key={index}
            category={collection.category}
            items={collection.items}
          />
        ))}
      </div>
    </section>
  )
}