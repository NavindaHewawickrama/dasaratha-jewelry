
// import { motion } from 'framer-motion'
// import { Mail, MessageCircle } from 'lucide-react'
// import { useTheme } from '../context/ThemeContext'

// export function Contact() {
//     const { theme } = useTheme()

//     return (
//         <section id="contact" className="relative py-32 overflow-hidden">
//             {/* Parallax Background */}
//             <div
//                 className="absolute inset-0 bg-cover bg-center bg-fixed"

//             />

//             {/* Overlay with direct hex colors */}
//             <div
//                 className={`absolute inset-0 ${theme === 'light'
//                         ? 'bg-[#F2E6CE]/20 mix-blend-multiply'
//                         : 'bg-[#0A0705]/20'
//                     }`}
//             />

//             <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
//                 {/* Header Section */}
//                 <div className="text-center mb-20">
//                     <p className={`font-sinhala text-sm md:text-base tracking-wider mb-4 opacity-60 ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
//                         }`}>
//                         අප හා සම්බන්ධ වන්න
//                     </p>

//                     <motion.h2
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         className={`text-4xl md:text-6xl mb-8 uppercase font-cheelaved tracking-widest ${theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'
//                             }`}
//                     >
//                         GET IN <span className="text-gold-500">TOUCH</span>
//                     </motion.h2>

//                     {theme === 'light' ? (
//                         <div className="newspaper-rule-thin mx-auto w-48" />
//                     ) : (
//                         <div className="w-24 h-px bg-gold-500 mx-auto" />
//                     )}
//                 </div>

//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
//                     {/* Contact Info Section */}
//                     <motion.div
//                         initial={{ opacity: 0, x: -30 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true }}
//                         className="space-y-12"
//                     >
//                         <div>
//                             <h3 className={`text-2xl mb-6 uppercase font-cheelaved tracking-widest ${theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'
//                                 }`}>
//                                 Direct Inquiries
//                             </h3>
//                             <p className={`leading-loose mb-8 ${theme === 'light'
//                                     ? 'text-[#5C3D1E] font-serif text-lg'
//                                     : 'text-[#A8A8A8] tracking-wide'
//                                 }`}>
//                                 For bespoke commissions, collection inquiries, or to schedule a
//                                 private viewing at our atelier, please reach out through your
//                                 preferred channel.
//                             </p>
//                         </div>

//                         <div className="space-y-6">
//                             {/* Email Contact */}
//                             <a
//                                 href="mailto:inquiries@dasarathajewels.com"
//                                 className={`flex rounded-lg items-center space-x-6 p-6 transition-all duration-300 group ${theme === 'light'
//                                         ? 'border-2 border-[#D4C4A0] bg-[#E8D9B8] hover:bg-[#D4C4A0]'
//                                         : 'border-2 border-brown-700 bg-brown-800/50 hover:border-gold-500 hover:bg-brown-800'
//                                     }`}
//                             >
//                                 <div className={`p-4 transition-transform rounded-lg duration-300 group-hover:scale-110 ${theme === 'light'
//                                         ? 'bg-[#D4C4A0] text-[#2A1A0A]'
//                                         : 'bg-brown-900 text-gold-500'
//                                     }`}>
//                                     <Mail size={24} />
//                                 </div>
//                                 <div>
//                                     <p className={`uppercase mb-1 font-cheelaved text-sm tracking-widest ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
//                                         }`}>
//                                         Email Us
//                                     </p>
//                                     <p className={`${theme === 'light'
//                                             ? 'text-[#2A1A0A] font-serif font-bold'
//                                             : 'text-[#D4D4D8] tracking-wider'
//                                         }`}>
//                                         inquiries@dasarathajewels.com
//                                     </p>
//                                 </div>
//                             </a>

//                             {/* WhatsApp Contact */}
//                             <a
//                                 href="https://wa.me/1234567890"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className={`flex rounded-lg items-center space-x-6 p-6 transition-all duration-300 group ${theme === 'light'
//                                         ? 'border-2 border-[#D4C4A0] bg-[#E8D9B8] hover:bg-[#D4C4A0]'
//                                         : 'border-2 border-brown-700 bg-brown-800/50 hover:border-gold-500 hover:bg-brown-800'
//                                     }`}
//                             >
//                                 <div className={`p-4 transition-transform duration-300 group-hover:scale-110 rounded-lg ${theme === 'light'
//                                         ? 'bg-[#D4C4A0] text-[#2A1A0A]'
//                                         : 'bg-brown-900 text-gold-500'
//                                     }`}>
//                                     <MessageCircle size={24} />
//                                 </div>
//                                 <div>
//                                     <p className={`uppercase mb-1 font-cheelaved text-sm tracking-widest ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
//                                         }`}>
//                                         WhatsApp
//                                     </p>
//                                     <p className={`${theme === 'light'
//                                             ? 'text-[#2A1A0A] font-serif font-bold'
//                                             : 'text-[#D4D4D8] tracking-wider'
//                                         }`}>
//                                         +94 77 123 4567
//                                     </p>
//                                 </div>
//                             </a>
//                         </div>
//                     </motion.div>

//                     {/* Contact Form Section */}
//                     <motion.div
//                         initial={{ opacity: 0, x: 30 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true }}
//                         className={`p-8 md:p-12 rounded-lg ${theme === 'light'
//                                 ? 'border-2 border-[#D4C4A0] bg-[#E8D9B8]'
//                                 : 'bg-brown-800/80 backdrop-blur-sm border-2 border-brown-700'
//                             }`}
//                     >
//                         <h3 className={`text-2xl mb-8 uppercase font-cheelaved tracking-widest ${theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'
//                             }`}>
//                             Send a Message
//                         </h3>

//                         <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
//                             <div>
//                                 <label className={`block uppercase mb-3 font-cheelaved text-sm tracking-widest ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
//                                     }`}>
//                                     Name
//                                 </label>
//                                 <input
//                                     type="text"
//                                     className={`w-full bg-transparent border-b-2 py-3 focus:outline-none transition-colors ${theme === 'light'
//                                             ? 'border-[#D4C4A0] focus:border-[#8B1A1A] text-[#2A1A0A] placeholder:text-[#5C3D1E] font-serif'
//                                             : 'border-brown-600 focus:border-gold-500 text-[#D4D4D8] placeholder:text-[#A8A8A8] tracking-wide'
//                                         }`}
//                                     placeholder="Your full name"
//                                 />
//                             </div>

//                             <div>
//                                 <label className={`block uppercase mb-3 font-cheelaved text-sm tracking-widest ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
//                                     }`}>
//                                     Email
//                                 </label>
//                                 <input
//                                     type="email"
//                                     className={`w-full bg-transparent border-b-2 py-3 focus:outline-none transition-colors ${theme === 'light'
//                                             ? 'border-[#D4C4A0] focus:border-[#8B1A1A] text-[#2A1A0A] placeholder:text-[#5C3D1E] font-serif'
//                                             : 'border-brown-600 focus:border-gold-500 text-[#D4D4D8] placeholder:text-[#A8A8A8] tracking-wide'
//                                         }`}
//                                     placeholder="Your email address"
//                                 />
//                             </div>

//                             <div>
//                                 <label className={`block uppercase mb-3 font-cheelaved text-sm tracking-widest ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
//                                     }`}>
//                                     Message
//                                 </label>
//                                 <textarea
//                                     rows={4}
//                                     className={`w-full bg-transparent border-b-2 py-3 focus:outline-none transition-colors resize-none ${theme === 'light'
//                                             ? 'border-[#D4C4A0] focus:border-[#8B1A1A] text-[#2A1A0A] placeholder:text-[#5C3D1E] font-serif'
//                                             : 'border-brown-600 focus:border-gold-500 text-[#D4D4D8] placeholder:text-[#A8A8A8] tracking-wide'
//                                         }`}
//                                     placeholder="How can we assist you?"
//                                 />
//                             </div>

//                             <button
//                                 type="submit"
//                                 className={`w-full rounded-lg py-4 uppercase text-sm font-bold transition-all duration-300 ${theme === 'light'
//                                         ? 'bg-[#8B1A1A] text-[#F2E6CE] hover:bg-[#A0522D] font-cheelaved tracking-widest border-2 border-[#D4C4A0]'
//                                         : 'bg-gold-600 hover:bg-gold-500 text-brown-900 font-cheelaved tracking-superwide'
//                                     }`}
//                             >
//                                 Send Inquiry
//                             </button>
//                         </form>
//                     </motion.div>
//                 </div>
//             </div>
//         </section>
//     )
// }

import { motion } from 'framer-motion'
import { Mail, MessageCircle } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export function Contact() {
    const { theme } = useTheme()

    return (
        <section id="contact" className="relative py-20 overflow-hidden">
            {/* Glass Morphism Overlay */}
            <div
                className={`absolute inset-0 backdrop-blur-sm ${theme === 'light'
                        ? 'bg-white/20'
                        : 'bg-black/40'
                    }`}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
                {/* Header Section - Glass Card */}
                <div className="text-center mb-12">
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
                            අප හා සම්බන්ධ වන්න
                        </p>

                        <h2 className={`text-4xl md:text-6xl lg:text-7xl mb-4 uppercase font-cheelaved tracking-widest ${theme === 'light'
                                ? 'text-[#2A1A0A] drop-shadow-sm'
                                : 'text-[#D4D4D8]'
                            }`}>
                            GET IN <span className="text-gold-500">TOUCH</span>
                        </h2>

                        {/* Unified Divider */}
                        <div className={`w-16 h-px ${theme === 'light' ? 'bg-[#D4C4A0]' : 'bg-gold-500'
                            } mx-auto`} />
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Contact Info Section - Glass Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={`p-6 md:p-8 rounded-2xl backdrop-blur-md transition-all duration-300 space-y-8 ${theme === 'light'
                                ? 'bg-white/30 border border-white/40 shadow-xl'
                                : 'bg-black/30 border border-gold-500/20 shadow-xl'
                            }`}
                        style={{
                            boxShadow: theme === 'light'
                                ? '0 8px 32px 0 rgba(31, 38, 135, 0.15)'
                                : '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
                        }}
                    >
                        <div>
                            <h3 className={`text-2xl mb-4 uppercase font-cheelaved tracking-widest ${theme === 'light'
                                    ? 'text-[#2A1A0A]'
                                    : 'text-[#D4D4D8]'
                                }`}>
                                Direct Inquiries
                            </h3>
                            <p className={`leading-relaxed ${theme === 'light'
                                    ? 'text-[#5C3D1E] font-serif text-base'
                                    : 'text-[#A8A8A8] tracking-wide text-sm'
                                }`}>
                                For bespoke commissions, collection inquiries, or to schedule a
                                private viewing at our atelier, please reach out through your
                                preferred channel.
                            </p>
                        </div>

                        <div className="space-y-5">
                            {/* Email Contact - Glass Button */}
                            <a
                                href="mailto:bdasaratha@gmail.com"
                                className={`flex rounded-xl items-center space-x-5 p-5 transition-all duration-300 group ${theme === 'light'
                                        ? 'bg-white/20 border border-white/40 hover:bg-white/30'
                                        : 'bg-black/20 border border-gold-500/20 hover:bg-black/40 hover:border-gold-500/40'
                                    }`}
                            >
                                <div className={`p-3 transition-transform rounded-xl duration-300 group-hover:scale-110 ${theme === 'light'
                                        ? 'bg-white/40 text-[#2A1A0A]'
                                        : 'bg-black/40 text-gold-500'
                                    }`}>
                                    <Mail size={22} />
                                </div>
                                <div>
                                    <p className={`uppercase mb-1 font-cheelaved text-xs tracking-widest ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
                                        }`}>
                                        Email Us
                                    </p>
                                    <p className={`text-sm ${theme === 'light'
                                            ? 'text-[#2A1A0A] font-serif font-bold'
                                            : 'text-[#D4D4D8] tracking-wider'
                                        }`}>
                                        bdasaratha@gmail.com
                                    </p>
                                </div>
                            </a>

                            {/* WhatsApp Contact - Glass Button */}
                            <a
                                href="https://wa.me/94782399243"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex rounded-xl items-center space-x-5 p-5 transition-all duration-300 group ${theme === 'light'
                                        ? 'bg-white/20 border border-white/40 hover:bg-white/30'
                                        : 'bg-black/20 border border-gold-500/20 hover:bg-black/40 hover:border-gold-500/40'
                                    }`}
                            >
                                <div className={`p-3 transition-transform duration-300 group-hover:scale-110 rounded-xl ${theme === 'light'
                                        ? 'bg-white/40 text-[#2A1A0A]'
                                        : 'bg-black/40 text-gold-500'
                                    }`}>
                                    <MessageCircle size={22} />
                                </div>
                                <div>
                                    <p className={`uppercase mb-1 font-cheelaved text-xs tracking-widest ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
                                        }`}>
                                        WhatsApp
                                    </p>
                                    <p className={`text-sm ${theme === 'light'
                                            ? 'text-[#2A1A0A] font-serif font-bold'
                                            : 'text-[#D4D4D8] tracking-wider'
                                        }`}>
                                        078 239 9243
                                    </p>
                                </div>
                            </a>
                        </div>
                    </motion.div>

                    {/* Contact Form Section - Glass Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={`p-6 md:p-8 rounded-2xl backdrop-blur-md transition-all duration-300 ${theme === 'light'
                                ? 'bg-white/30 border border-white/40 shadow-xl'
                                : 'bg-black/30 border border-gold-500/20 shadow-xl'
                            }`}
                        style={{
                            boxShadow: theme === 'light'
                                ? '0 8px 32px 0 rgba(31, 38, 135, 0.15)'
                                : '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
                        }}
                    >
                        <h3 className={`text-2xl mb-6 uppercase font-cheelaved tracking-widest ${theme === 'light'
                                ? 'text-[#2A1A0A]'
                                : 'text-[#D4D4D8]'
                            }`}>
                            Send a Message
                        </h3>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className={`block uppercase mb-2 font-cheelaved text-xs tracking-widest ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
                                    }`}>
                                    Name
                                </label>
                                <input
                                    type="text"
                                    className={`w-full rounded-xl px-4 py-3 backdrop-blur-sm transition-all duration-300 focus:outline-none ${theme === 'light'
                                            ? 'bg-white/20 border border-white/40 focus:border-gold-500/50 text-[#2A1A0A] placeholder:text-[#5C3D1E]/50 font-serif'
                                            : 'bg-black/20 border border-gold-500/20 focus:border-gold-500/50 text-[#D4D4D8] placeholder:text-[#A8A8A8]/50 tracking-wide'
                                        }`}
                                    placeholder="Your full name"
                                />
                            </div>

                            <div>
                                <label className={`block uppercase mb-2 font-cheelaved text-xs tracking-widest ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
                                    }`}>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className={`w-full rounded-xl px-4 py-3 backdrop-blur-sm transition-all duration-300 focus:outline-none ${theme === 'light'
                                            ? 'bg-white/20 border border-white/40 focus:border-gold-500/50 text-[#2A1A0A] placeholder:text-[#5C3D1E]/50 font-serif'
                                            : 'bg-black/20 border border-gold-500/20 focus:border-gold-500/50 text-[#D4D4D8] placeholder:text-[#A8A8A8]/50 tracking-wide'
                                        }`}
                                    placeholder="Your email address"
                                />
                            </div>

                            <div>
                                <label className={`block uppercase mb-2 font-cheelaved text-xs tracking-widest ${theme === 'light' ? 'text-[#5C3D1E]' : 'text-[#A8A8A8]'
                                    }`}>
                                    Message
                                </label>
                                <textarea
                                    rows={4}
                                    className={`w-full rounded-xl px-4 py-3 backdrop-blur-sm transition-all duration-300 focus:outline-none resize-none ${theme === 'light'
                                            ? 'bg-white/20 border border-white/40 focus:border-gold-500/50 text-[#2A1A0A] placeholder:text-[#5C3D1E]/50 font-serif'
                                            : 'bg-black/20 border border-gold-500/20 focus:border-gold-500/50 text-[#D4D4D8] placeholder:text-[#A8A8A8]/50 tracking-wide'
                                        }`}
                                    placeholder="How can we assist you?"
                                />
                            </div>

                            <button
                                type="submit"
                                className={`w-full rounded-xl py-4 uppercase text-sm font-bold transition-all duration-300 ${theme === 'light'
                                        ? 'bg-white/40 border border-white/50 text-[#2A1A0A] hover:bg-white/50 font-cheelaved tracking-widest'
                                        : 'bg-gold-500/20 border border-gold-500/40 text-gold-500 hover:bg-gold-500/30 font-cheelaved tracking-widest'
                                    }`}
                            >
                                Send Inquiry
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}