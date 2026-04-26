import { useTheme } from '../context/ThemeContext'

interface DecoWord {
    text: string
    sinhala?: boolean
    top: string
    left: string
    size: string
    rotate: string
    opacity: number
}

const lightWords: DecoWord[] = [
    {
        text: 'ආයුබෝවන්',
        sinhala: true,
        top: '5%',
        left: '3%',
        size: 'text-6xl md:text-8xl',
        rotate: '-12deg',
        opacity: 0.06,
    },
    {
        text: 'SERENDIB',
        top: '12%',
        left: '65%',
        size: 'text-5xl md:text-7xl',
        rotate: '8deg',
        opacity: 0.07,
    },
    {
        text: 'ශ්‍රී ලංකා',
        sinhala: true,
        top: '22%',
        left: '80%',
        size: 'text-4xl md:text-6xl',
        rotate: '-90deg',
        opacity: 0.06,
    },
    {
        text: 'HERITAGE',
        top: '30%',
        left: '2%',
        size: 'text-7xl md:text-9xl',
        rotate: '90deg',
        opacity: 0.05,
    },
    {
        text: 'සාම්ප්‍රදායික',
        sinhala: true,
        top: '38%',
        left: '50%',
        size: 'text-5xl md:text-7xl',
        rotate: '-5deg',
        opacity: 0.06,
    },
    {
        text: 'WELCOME',
        top: '45%',
        left: '10%',
        size: 'text-6xl md:text-8xl',
        rotate: '15deg',
        opacity: 0.06,
    },
    {
        text: 'ස්වර්ණාභරණ',
        sinhala: true,
        top: '55%',
        left: '70%',
        size: 'text-4xl md:text-6xl',
        rotate: '-8deg',
        opacity: 0.07,
    },
    {
        text: 'CRAFT',
        top: '60%',
        left: '5%',
        size: 'text-8xl md:text-[10rem]',
        rotate: '-3deg',
        opacity: 0.05,
    },
    {
        text: 'උරුමය',
        sinhala: true,
        top: '68%',
        left: '40%',
        size: 'text-5xl md:text-7xl',
        rotate: '12deg',
        opacity: 0.06,
    },
    {
        text: 'JEWELS',
        top: '75%',
        left: '75%',
        size: 'text-6xl md:text-8xl',
        rotate: '-15deg',
        opacity: 0.06,
    },
    {
        text: 'රන්',
        sinhala: true,
        top: '82%',
        left: '15%',
        size: 'text-7xl md:text-9xl',
        rotate: '5deg',
        opacity: 0.05,
    },
    {
        text: 'AYUBOWAN',
        top: '88%',
        left: '55%',
        size: 'text-5xl md:text-7xl',
        rotate: '-10deg',
        opacity: 0.07,
    },
    {
        text: 'නිර්මාණ',
        sinhala: true,
        top: '15%',
        left: '35%',
        size: 'text-4xl md:text-5xl',
        rotate: '20deg',
        opacity: 0.05,
    },
    {
        text: 'SRI LANKA',
        top: '50%',
        left: '25%',
        size: 'text-4xl md:text-6xl',
        rotate: '-18deg',
        opacity: 0.06,
    },
    {
        text: 'WANAKKAM',
        top: '95%',
        left: '8%',
        size: 'text-5xl md:text-7xl',
        rotate: '7deg',
        opacity: 0.06,
    },
]

const darkWords: DecoWord[] = [
    {
        text: 'යක්ෂ',
        sinhala: true,
        top: '8%',
        left: '5%',
        size: 'text-7xl md:text-9xl',
        rotate: '-10deg',
        opacity: 0.06,
    },
    {
        text: 'RAKSHA',
        top: '15%',
        left: '70%',
        size: 'text-6xl md:text-8xl',
        rotate: '12deg',
        opacity: 0.06,
    },
    {
        text: 'මුහුණු',
        sinhala: true,
        top: '25%',
        left: '85%',
        size: 'text-5xl md:text-7xl',
        rotate: '-90deg',
        opacity: 0.05,
    },
    {
        text: 'MASKS',
        top: '35%',
        left: '3%',
        size: 'text-8xl md:text-[10rem]',
        rotate: '90deg',
        opacity: 0.05,
    },
    {
        text: 'සන්නි',
        sinhala: true,
        top: '42%',
        left: '45%',
        size: 'text-5xl md:text-7xl',
        rotate: '-6deg',
        opacity: 0.06,
    },
    {
        text: 'KOLAM',
        top: '52%',
        left: '15%',
        size: 'text-6xl md:text-8xl',
        rotate: '8deg',
        opacity: 0.06,
    },
    {
        text: 'දේවාල',
        sinhala: true,
        top: '62%',
        left: '65%',
        size: 'text-5xl md:text-7xl',
        rotate: '-12deg',
        opacity: 0.06,
    },
    {
        text: 'RITUAL',
        top: '70%',
        left: '80%',
        size: 'text-6xl md:text-8xl',
        rotate: '15deg',
        opacity: 0.05,
    },
    {
        text: 'බලි',
        sinhala: true,
        top: '78%',
        left: '10%',
        size: 'text-7xl md:text-9xl',
        rotate: '-5deg',
        opacity: 0.06,
    },
    {
        text: 'DEMON',
        top: '85%',
        left: '50%',
        size: 'text-5xl md:text-7xl',
        rotate: '10deg',
        opacity: 0.06,
    },
    {
        text: 'තෝවිල',
        sinhala: true,
        top: '92%',
        left: '30%',
        size: 'text-4xl md:text-6xl',
        rotate: '-8deg',
        opacity: 0.05,
    },
]

export function DecorativeBackground() {
    const { theme } = useTheme()
    const words = theme === 'light' ? lightWords : darkWords

    // Glass morphism gradient colors based on theme
    const textColor = theme === 'light'
        ? 'from-gold-500/20 via-gold-500/10 to-transparent'
        : 'from-gold-500/30 via-gold-500/15 to-transparent'

    return (
        <>
            {/* Decorative text layer */}
            <div
                className="fixed inset-0 overflow-hidden pointer-events-none z-0"
                aria-hidden="true"
            >
                {words.map((word, i) => (
                    <span
                        key={i}
                        className={`deco-text ${word.size} ${word.sinhala ? 'font-sinhala' : 'font-cheelaved'} font-bold bg-gradient-to-r ${textColor} bg-clip-text text-transparent`}
                        style={{
                            position: 'absolute',
                            top: word.top,
                            left: word.left,
                            transform: `rotate(${word.rotate})`,
                            opacity: word.opacity,
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {word.text}
                    </span>
                ))}
            </div>

            {/* Glass blur background elements for depth */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <div className={`absolute top-[10%] left-[5%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full ${theme === 'light'
                        ? 'bg-gold-500/5 blur-3xl'
                        : 'bg-gold-500/10 blur-3xl'
                    }`} />
                <div className={`absolute bottom-[20%] right-[10%] w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full ${theme === 'light'
                        ? 'bg-amber-500/5 blur-3xl'
                        : 'bg-amber-500/8 blur-3xl'
                    }`} />
                <div className={`absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] rounded-full ${theme === 'light'
                        ? 'bg-gold-500/3 blur-3xl'
                        : 'bg-gold-500/5 blur-3xl'
                    }`} />
            </div>
        </>
    )
}