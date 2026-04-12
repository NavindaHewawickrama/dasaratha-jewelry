
import { MessageCircle} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
export function Footer() {
    const { theme } = useTheme()
    return (
        <footer
            className={`py-16 relative z-10 ${theme === 'light' ? 'bg-brown-800 border-t-2 border-brown-700 border-dashed' : 'bg-brown-900 border-t border-brown-800'}`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
                <a
                    href="#"
                    className="text-silver-200 text-2xl font-bold mb-4 uppercase font-cheelaved tracking-widest"
                >
                    SERENDIB <span className="text-gold-500">JEWELS</span>
                </a>

                <p className="font-sinhala text-silver-400 text-sm tracking-wider mb-8 opacity-60">
                    සෙරෙන්දිබ් ස්වර්ණාභරණ
                </p>

                <div className="flex space-x-8 mb-12">
                    {/* <a
                        href="#"
                        className={`transition-colors ${theme === 'light' ? 'text-silver-300 hover:text-gold-600' : 'text-silver-400 hover:text-gold-500'}`}
                    >
                        <Instagram size={24} />
                    </a>
                    <a
                        href="#"
                        className={`transition-colors ${theme === 'light' ? 'text-silver-300 hover:text-gold-600' : 'text-silver-400 hover:text-gold-500'}`}
                    >
                        <Facebook size={24} />
                    </a> */}
                    <a
                        href="#"
                        className={`transition-colors ${theme === 'light' ? 'text-silver-300 hover:text-gold-600' : 'text-silver-400 hover:text-gold-500'}`}
                    >
                        <MessageCircle size={24} />
                    </a>
                </div>

                <div className="text-center space-y-4">
                    <p className="text-silver-400 uppercase tracking-widest text-sm">
                        © {new Date().getFullYear()} Serendib Jewels. All rights reserved.
                    </p>
                    <p
                        className={`text-silver-500 uppercase ${theme === 'light' ? 'font-serif text-xs' : 'tracking-widest text-[10px]'}`}
                    >
                        Crafted with precision. Designed for eternity.
                    </p>
                </div>
            </div>
        </footer>
    )
}
