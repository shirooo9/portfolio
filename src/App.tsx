import { useEffect, useState } from 'react'
import SplashCursor from './components/SplashCursor'
import About from './components/sections/About'
import ContactFooter from './components/sections/ContactFooter'
import Experience from './components/sections/Experience'
import Hero from './components/sections/Hero'
import Navbar from './components/sections/Navbar'
import TechStack from './components/sections/TechStack'
import Work from './components/sections/Work'
import { portfolio } from './data/portfolio'

export default function App() {
  const [light, setLight] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
  }, [light])

  return (
    <>
      <title>{portfolio.identity.fullName}</title>
      <meta name="description" content={portfolio.identity.tagline} />
      <SplashCursor light={light} />
      <Navbar light={light} onToggleTheme={() => setLight(value => !value)} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Work />
        <TechStack />
      </main>
      <ContactFooter />
    </>
  )
}
