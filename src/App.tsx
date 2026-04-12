import { useEffect } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Collections } from './components/Collections'
import { ParallaxDivider } from './components/ParallaxDivider'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { DecorativeBackground } from './components/DecorativeBackground'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import fullBgLight from './assets/bg-1.jpg' // Add your light theme full-page background
import fullBgDark from './assets/bg-black1.png' // Add your dark theme full-page background

function AppContent() {
  const { theme } = useTheme()

  const parallaxImages = {
    light: {
      divider1: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Sigiriya_frescoes.jpg/1280px-Sigiriya_frescoes.jpg',
      divider2: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Embekka_Devalaya_01.jpg/800px-Embekka_Devalaya_01.jpg',
      divider3: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Dambulla_cave_paintings.jpg/1280px-Dambulla_cave_paintings.jpg',
    },
    dark: {
      divider1: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Wooden_mask_-_Sri_Lanka.jpg/800px-Wooden_mask_-_Sri_Lanka.jpg',
      divider2: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Sri_Lankan_Traditional_Mask.jpg/800px-Sri_Lankan_Traditional_Mask.jpg',
      divider3: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Sri_Lanka_-_Mask.jpg/800px-Sri_Lanka_-_Mask.jpg',
    },
  }

  const currentImages = theme === 'light' ? parallaxImages.light : parallaxImages.dark

  useEffect(() => {
    console.log('Current theme in App:', theme)
    console.log('HTML data-theme:', document.documentElement.getAttribute('data-theme'))
  }, [theme])

  return (
    <div className={`relative min-h-screen font-sans selection:bg-gold-500/30 selection:text-gold-500 ${
      theme === 'light' ? 'text-[#2A1A0A]' : 'text-[#D4D4D8]'
    }`}>
      {/* Full Page Background with Parallax */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-fixed z-0"
        style={{
          backgroundImage: theme === 'light' ? `url(${fullBgLight})` : `url(${fullBgDark})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      
      {/* Overlay for better text readability */}
      <div 
        className={`fixed inset-0 z-0 ${
          theme === 'light' ? 'bg-[#F2E6CE]/60' : 'bg-[#0A0705]/80'
        }`} 
      />
      
      {/* Decorative scattered text background */}
      <DecorativeBackground />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <ParallaxDivider imageUrl={currentImages.divider1} height="h-[30vh]" />
          <About />
          <ParallaxDivider imageUrl={currentImages.divider2} height="h-[40vh]" />
          <Collections />
          <ParallaxDivider imageUrl={currentImages.divider3} height="h-[50vh]" />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}