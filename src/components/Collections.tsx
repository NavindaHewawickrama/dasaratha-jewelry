
// import { WorkCarousel } from './WorkCarousel'
// import { motion } from 'framer-motion'
// import { useTheme } from '../context/ThemeContext'

// const collectionsData = [
//   {
//     category: 'Rings',
//     items: [
//       { id: 'r1', title: 'Eternity Band', image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800' },
//       { id: 'r2', title: 'Sapphire Halo', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
//       { id: 'r3', title: 'Vintage Solitaire', image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800' },
//       { id: 'r4', title: 'Gold Signet', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
//     ],
//   },
//   {
//     category: 'Necklaces',
//     items: [
//       { id: 'n1', title: 'Pearl Drop', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
//       { id: 'n2', title: 'Diamond Choker', image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800' },
//       { id: 'n3', title: 'Gold Chain', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
//       { id: 'n4', title: 'Emerald Pendant', image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800' },
//     ],
//   },
//   {
//     category: 'Desk and Table Designs',
//     items: [
//       { id: 'd1', title: 'Silver Chalice', image: 'https://images.unsplash.com/photo-1578681994506-b8f463449011?q=80&w=800' },
//       { id: 'd2', title: 'Ornate Box', image: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?q=80&w=800' },
//       { id: 'd3', title: 'Gold Inkwell', image: 'https://images.unsplash.com/photo-1578681994506-b8f463449011?q=80&w=800' },
//     ],
//   },
//   {
//     category: 'Bracelets',
//     items: [
//       { id: 'b1', title: 'Tennis Bracelet', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
//       { id: 'b2', title: 'Cuff Bangle', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
//       { id: 'b3', title: 'Charm Link', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800' },
//     ],
//   },
//   {
//     category: 'Earrings',
//     items: [
//       { id: 'e1', title: 'Diamond Studs', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800' },
//       { id: 'e2', title: 'Gold Hoops', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800' },
//       { id: 'e3', title: 'Chandelier Drops', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800' },
//     ],
//   },
// ]

// export function Collections() {
//   const { theme } = useTheme()

//   return (
//     <section id="collections" className={`bg-black/20 py-24 relative z-10 ${theme === 'light' ? 'bg-transparent' : 'bg-transparent'
//       }`}>
//       <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-16 text-center">
//         {theme === 'light' && <div className="newspaper-rule mb-8" />}

//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//         >
//           <p className={`font-sinhala text-sm md:text-base tracking-wider mb-4 opacity-60 ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
//             }`}>
//             අපගේ නිර්මාණ
//           </p>

//           <h2 className={`text-5xl md:text-7xl mb-4 uppercase font-cheelaved tracking-widest ${theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'
//             }`}>
//             OUR <span className="text-gold-500">CRAFT</span>
//           </h2>

//           <p className={`font-sinhala text-sm md:text-base tracking-wider mt-2 opacity-60 ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
//             }`}>
//             සෑම නිර්මාණයක්ම අද්විතීයයි
//           </p>
//         </motion.div>

//         {theme === 'light' ? (
//           <div className="newspaper-rule mt-8" />
//         ) : (
//           <div className="w-24 h-px bg-gold-500 mx-auto mt-6" />
//         )}
//       </div>

//       <div className="flex flex-col overflow-x-hidden overflow-y-hidden">
//         {collectionsData.map((collection, index) => (
//           <WorkCarousel
//             key={index}
//             category={collection.category}
//             items={collection.items}
//           />
//         ))}
//       </div>
//     </section>
//   )
// }

import { WorkCarousel } from './WorkCarousel'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const collectionsData = [
  {
    category: 'Rings',
    items: [
      { id: 'r1', title: 'Eternity Band', image: 'https://images.pexels.com/photos/34583122/pexels-photo-34583122.jpeg' },
      { id: 'r2', title: 'Sapphire Halo', image: 'https://images.pexels.com/photos/4364769/pexels-photo-4364769.jpeg' },
      { id: 'r3', title: 'Vintage Solitaire', image: 'https://images.pexels.com/photos/31729341/pexels-photo-31729341.jpeg' },
      { id: 'r4', title: 'Gold Signet', image: 'https://images.pexels.com/photos/30206070/pexels-photo-30206070.jpeg' },
      { id: 'r5', title: 'Free styling', image: 'https://images.pexels.com/photos/28714161/pexels-photo-28714161.jpeg' },
    ],
  },
  {
    category: 'Necklaces',
    items: [
      { id: 'n1', title: 'Pearl Drop', image: 'https://images.pexels.com/photos/19869442/pexels-photo-19869442.jpeg' },
      { id: 'n2', title: 'Diamond Choker', image: 'https://images.pexels.com/photos/16124741/pexels-photo-16124741.jpeg' },
      { id: 'n3', title: 'Gold Chain', image: 'https://images.pexels.com/photos/16109185/pexels-photo-16109185.jpeg' },
      { id: 'n4', title: 'Emerald Pendant', image: 'https://images.pexels.com/photos/8891952/pexels-photo-8891952.jpeg' },
      { id: '5', title: 'Free Styling', image: 'https://images.pexels.com/photos/15967403/pexels-photo-15967403.jpeg' },
    ],
  },
  {
    category: 'Desk and Table Designs',
    items: [
      { id: 'd1', title: 'Silver Chalice', image: 'https://images.pexels.com/photos/33461094/pexels-photo-33461094.jpeg' },
      { id: 'd2', title: 'Ornate Box', image: 'https://images.pexels.com/photos/34673097/pexels-photo-34673097.jpeg' },
      { id: 'd3', title: 'Gold Inkwell', image: 'https://images.pexels.com/photos/18362749/pexels-photo-18362749.jpeg' },
      { id: 'd4', title: 'Table Cutlery', image: 'https://images.pexels.com/photos/8788308/pexels-photo-8788308.jpeg' },
    ],
  },
  {
    category: 'Bracelets',
    items: [
      { id: 'b1', title: 'Tennis Bracelet', image: 'https://images.pexels.com/photos/12507515/pexels-photo-12507515.jpeg' },
      { id: 'b2', title: 'Cuff Bangle', image: 'https://images.pexels.com/photos/32501477/pexels-photo-32501477.jpeg' },
      { id: 'b3', title: 'Charm Link', image: 'https://images.pexels.com/photos/31605843/pexels-photo-31605843.jpeg' },
      { id: 'b4', title: 'Gold Link', image: 'https://images.pexels.com/photos/12194299/pexels-photo-12194299.jpeg' },
    ],
  },
  {
    category: 'Earrings',
    items: [
      { id: 'e1', title: 'Diamond Studs', image: 'https://images.pexels.com/photos/9649312/pexels-photo-9649312.jpeg' },
      { id: 'e2', title: 'Gold Hoops', image: 'https://images.pexels.com/photos/34372559/pexels-photo-34372559.jpeg' },
      { id: 'e3', title: 'Chandelier Drops', image: 'https://images.pexels.com/photos/35137273/pexels-photo-35137273.jpeg' },
    ],
  },
]

export function Collections() {
  const { theme } = useTheme()

  return (
    <section id="collections" className="relative z-10 py-20">
      {/* Distinct background layer to separate from About section */}
      <div className={`absolute inset-0 ${theme === 'light'
          ? 'bg-gradient-to-b from-transparent via-white/10 to-transparent'
          : 'bg-gradient-to-b from-transparent via-gold-500/5 to-transparent'
        }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 mb-12 text-center">
        {/* Glass Card Header - More prominent than About section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`inline-block p-6 md:p-8 rounded-2xl backdrop-blur-md transition-all duration-300 ${theme === 'light'
              ? 'bg-white/40 border border-white/50 shadow-xl'
              : 'bg-black/40 border border-gold-500/30 shadow-xl'
            }`}
          style={{
            boxShadow: theme === 'light'
              ? '0 8px 32px 0 rgba(31, 38, 135, 0.2)'
              : '0 8px 32px 0 rgba(0, 0, 0, 0.4)'
          }}
        >
          <p className={`font-sinhala text-sm md:text-base tracking-wider mb-3 ${theme === 'light' ? 'text-[#3B2507]' : 'text-[#C0C0C0]'
            }`}>
            අපගේ නිර්මාණ
          </p>

          <h2 className={`text-4xl md:text-6xl lg:text-7xl mb-3 uppercase font-cheelaved tracking-widest ${theme === 'light'
              ? 'text-[#2A1A0A] drop-shadow-sm'
              : 'text-[#D4D4D8]'
            }`}>
            OUR <span className="text-gold-500">CRAFT</span>
          </h2>

          <p className={`font-sinhala text-sm md:text-base tracking-wider mt-2 ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
            }`}>
            සෑම නිර්මාණයක්ම අද්විතීයයි
          </p>

          {/* Unified Divider */}
          <div className={`w-16 h-px ${theme === 'light' ? 'bg-[#D4C4A0]' : 'bg-gold-500'
            } mx-auto mt-6`} />
        </motion.div>
      </div>

      {/* Carousel Section */}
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