// import { motion } from 'framer-motion'
// import { useTheme } from '../context/ThemeContext'
// import picture1 from '../assets/ambekke2.jpg'

// export function About() {
//   const { theme } = useTheme()

//   return (
//     <section id="about" className="px-6 md:px-12 lg:px-24 relative z-10">
//       <div className="max-w-7xl mx-auto">
//         {/* Top newspaper rule for light mode */}
//         {theme === 'light' && <div className="newspaper-rule mb-16" />}

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
//           {/* Image Section */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: '-100px' }}
//             transition={{ duration: 0.8 }}
//             className="relative"
//           >
//             {/* Image Container - Fixed padding for both themes */}
//             <div className="aspect-[4/5] overflow-hidden relative z-10 rounded-lg">
//               <img
//                 src={picture1}
//                 alt="Traditional Sri Lankan wood carvings at Embekka Devalaya"
//                 className={`w-full h-full object-cover transition-all duration-500 ${theme === 'light' ? 'sepia-img' : ''
//                   }`}
//               />
//             </div>

//             {/* Decorative border for BOTH themes (but different styles) */}
//             {theme === 'light' ? (
//               // Light mode border - vintage card style
//               <div className="rounded-lg absolute -inset-4 border-2 border-[#D4C4A0] bg-[#F2E6CE]/30 z-0 hidden md:block" />
//             ) : (
//               // Dark mode border - gold accent
//               <div className="rounded-lg absolute -inset-4 border border-gold-500/30 z-0 hidden md:block" />
//             )}
//           </motion.div>

//           {/* Text Section */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: '-100px' }}
//             transition={{ duration: 0.8 }}
//           >
//             {/* Sinhala label */}
//             <p className={`font-sinhala text-sm tracking-wider mb-3 opacity-60 ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
//               }`}>
//               උරුමය සහ සම්ප්‍රදාය
//             </p>

//             {/* Main heading */}
//             <h2 className={`text-4xl md:text-6xl tracking-widest mb-8 font-cheelaved uppercase ${theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'
//               }`}>
//               THE <span className="text-gold-500">HERITAGE</span>
//             </h2>

//             {/* Divider */}
//             {theme === 'light' ? (
//               <div className="newspaper-rule-thin mb-10" />
//             ) : (
//               <div className="w-16 h-px bg-gold-500 mb-10" />
//             )}

//             {/* Description text */}
//             <div className={`space-y-6 leading-relaxed ${theme === 'light'
//                 ? 'text-[#5C3D1E] font-serif text-base md:text-lg text-justify'
//                 : 'text-[#A8A8A8] tracking-wide text-sm md:text-base'
//               }`}>
//               <p>
//                 <span className={`float-left text-5xl leading-none pr-2 ${theme === 'light' ? 'font-cheelaved text-[#2A1A0A]' : 'font-cheelaved text-[#D4D4D8]'
//                   }`}>
//                   R
//                 </span>
//                 ooted in centuries of traditional artistry, our workshop brings
//                 forth designs that echo the grandeur of ancient kingdoms while
//                 embracing the minimalist elegance of the modern era.
//               </p>
//               <p>
//                 Every piece is meticulously handcrafted, ensuring that the soul
//                 of the artisan is forever intertwined with the precious metals
//                 and stones. We do not merely make jewelry; we forge heirlooms.
//               </p>
//               <p>
//                 From the initial sketch to the final polish, our dedication to
//                 perfection is unwavering. We source only the finest materials,
//                 treating each creation with the reverence it deserves.
//               </p>
//             </div>

//             {/* Footer with establishment info */}
//             <div className={`mt-12 pt-8 ${theme === 'light'
//                 ? 'border-t-2 border-[#D4C4A0] border-dashed'
//                 : 'border-t border-brown-800'
//               }`}>
//               <p className={`uppercase ${theme === 'light'
//                   ? 'text-[#5C3D1E] tracking-widest text-sm'
//                   : 'text-[#A8A8A8] tracking-widest text-xs'
//                 }`}>
//                 Est. 1998 — Handcrafted with passion
//               </p>
//             </div>
//           </motion.div>
//         </div>

//         {/* Bottom newspaper rule for light mode */}
//         {theme === 'light' && <div className="newspaper-rule mt-16" />}
//       </div>
//     </section>
//   )
// }

import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import picture1 from '../assets/ambekke2.jpg'

export function About() {
  const { theme } = useTheme()

  return (
    <section id="about" className="px-4 sm:px-6 md:px-12 lg:px-24 relative z-10 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Image Section - Glass Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Glass Card Container for Image */}
            <div className={`aspect-[4/5] overflow-hidden relative z-10 rounded-2xl backdrop-blur-md transition-all duration-300 ${
              theme === 'light'
                ? 'bg-white/30 border border-white/40 p-3 shadow-xl'
                : 'bg-black/30 border border-gold-500/20 p-3 shadow-xl'
            }`}
            style={{
              boxShadow: theme === 'light' 
                ? '0 8px 32px 0 rgba(31, 38, 135, 0.15)' 
                : '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
            }}>
              <div className="w-full h-full rounded-xl overflow-hidden">
                <img
                  src={picture1}
                  alt="Traditional Sri Lankan wood carvings at Embekka Devalaya"
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    theme === 'light' ? 'sepia-img' : ''
                  }`}
                />
              </div>
            </div>

            {/* Decorative glass border - Same for both themes, just different opacity */}
            <div className={`rounded-2xl absolute -inset-5 z-0 hidden md:block backdrop-blur-sm ${
              theme === 'light'
                ? 'bg-white/10 border border-white/30'
                : 'bg-gold-500/5 border border-gold-500/20'
            }`} />
          </motion.div>

          {/* Text Section - Glass Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className={`rounded-2xl backdrop-blur-md transition-all duration-300 p-6 md:p-8 ${
              theme === 'light'
                ? 'bg-white/30 border border-white/40 shadow-xl'
                : 'bg-black/30 border border-gold-500/20 shadow-xl'
            }`}
            style={{
              boxShadow: theme === 'light' 
                ? '0 8px 32px 0 rgba(31, 38, 135, 0.15)' 
                : '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
            }}
          >
            {/* Sinhala label */}
            <p className={`font-sinhala text-sm tracking-wider mb-3 ${
              theme === 'light' 
                ? 'text-[#3B2507]' 
                : 'text-[#C0C0C0]'
            }`}>
              උරුමය සහ සම්ප්‍රදාය
            </p>

            {/* Main heading - Same fonts as Hero */}
            <h2 className={`text-4xl md:text-6xl tracking-widest mb-6 font-cheelaved uppercase ${
              theme === 'light' 
                ? 'text-[#2A1A0A] drop-shadow-sm' 
                : 'text-[#D4D4D8]'
            }`}>
              THE <span className="text-gold-500">HERITAGE</span>
            </h2>

            {/* Unified Divider - Same for both themes */}
            <div className={`w-16 h-px ${
              theme === 'light' ? 'bg-[#D4C4A0]' : 'bg-gold-500'
            } mb-8`} />

            {/* Description text */}
            <div className={`space-y-5 leading-relaxed ${
              theme === 'light'
                ? 'text-[#5C3D1E] font-serif text-base md:text-lg'
                : 'text-[#A8A8A8] tracking-wide text-sm md:text-base'
            }`}>
              <p>
                <span className={`float-left text-5xl leading-none pr-2 font-cheelaved ${
                  theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'
                }`}>
                  R
                </span>
                ooted in centuries of traditional artistry, our workshop brings
                forth designs that echo the grandeur of ancient kingdoms while
                embracing the minimalist elegance of the modern era.
              </p>
              <p>
                Every piece is meticulously handcrafted, ensuring that the soul
                of the artisan is forever intertwined with the precious metals
                and stones. We do not merely make jewelry; we forge heirlooms.
              </p>
              <p>
                From the initial sketch to the final polish, our dedication to
                perfection is unwavering. We source only the finest materials,
                treating each creation with the reverence it deserves.
              </p>
            </div>

            {/* Footer with establishment info - Glass style */}
            <div className={`mt-10 pt-6 border-t ${
              theme === 'light' ? 'border-[#D4C4A0]/50' : 'border-gold-500/20'
            }`}>
              <p className={`uppercase tracking-widest text-xs ${
                theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
              }`}>
                Est. 1998 — Handcrafted with passion
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}