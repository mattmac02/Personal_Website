import { Menu, X, Download } from 'lucide-react'
import { useState, useEffect } from 'react'

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [scrolled, setScrolled] = useState(false)

  const menuItems = [
    { text: 'About', href: '#about' },
    { text: 'Projects', href: '#projects' },
    { text: 'Games', href: '#games' },
    { text: 'Experience', href: '#experience' },
    { text: 'Contact', href: '#contact' },
  ]

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = ['hero', 'about', 'projects', 'games', 'experience', 'contact']
      const pos = window.scrollY + 140
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top + window.scrollY <= pos) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (href: string) => activeSection === href.replace('#', '')

  return (
    <nav className="fixed inset-x-0 top-0 z-50">
      <div
        className="transition-colors duration-300"
        style={{
          background: scrolled ? 'var(--nav-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
        }}
      >
        <div className="container-max flex h-16 items-center justify-between">
          <button
            onClick={() => scrollToSection('#hero')}
            className="flex items-baseline gap-2.5 text-left"
            aria-label="Back to top"
          >
            <span className="text-[15px] font-semibold tracking-tight ink">
              Matthew MacEachern
            </span>
            <span className="mono-label hidden sm:inline" style={{ color: 'var(--accent)' }}>
              Shopify
            </span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {menuItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200"
                style={{
                  color: isActive(item.href) ? 'var(--nav-active-text)' : 'var(--muted)',
                  background: isActive(item.href) ? 'var(--nav-active-bg)' : 'transparent',
                }}
              >
                {item.text}
              </button>
            ))}
            <a
              href="/assets/Matthew_Resume.pdf"
              download="Matthew_Resume.pdf"
              className="btn-ghost ml-3 !px-4 !py-1.5"
            >
              <Download size={14} />
              Resume
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-full p-2 ink md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="container-max pb-4 md:hidden">
            <div
              className="space-y-1 rounded-2xl p-2"
              style={{ background: 'var(--mobile-menu-bg)', border: '1px solid var(--line)' }}
            >
              {menuItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium"
                  style={{
                    color: isActive(item.href) ? 'var(--nav-active-text)' : 'var(--muted)',
                    background: isActive(item.href) ? 'var(--nav-active-bg)' : 'transparent',
                  }}
                >
                  {item.text}
                </button>
              ))}
              <a
                href="/assets/Matthew_Resume.pdf"
                download="Matthew_Resume.pdf"
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ink"
              >
                <Download size={15} /> Download resume
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
