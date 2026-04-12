
import { useTheme } from '../context/ThemeContext'
interface ParallaxDividerProps {
    imageUrl: string
    height?: string
}
export function ParallaxDivider({
    imageUrl,
    height = 'h-64 md:h-96',
}: ParallaxDividerProps) {
    const { theme } = useTheme()
    return (
        <div className={`relative w-full ${height} overflow-hidden`}>
            <div
                className={`absolute inset-0 bg-cover bg-center bg-fixed ${theme === 'light' ? 'sepia-img' : ''}`}
                style={{
                    backgroundImage: `url("${imageUrl}")`,
                }}
            />
            <div
                className={`absolute inset-0 ${theme === 'light' ? 'bg-brown-900/30 mix-blend-multiply' : 'bg-brown-900/60 mix-blend-multiply'}`}
            />
            <div
                className={`absolute inset-0 bg-gradient-to-b ${theme === 'light' ? 'from-brown-900/40 via-transparent to-brown-900/40' : 'from-brown-900/80 via-transparent to-brown-900/80'}`}
            />
        </div>
    )
}
