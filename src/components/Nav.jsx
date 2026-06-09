import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      height: 'var(--nav-height)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 48px',
      borderBottom: '1px solid var(--border)',
      transition: 'background 0.3s ease, backdrop-filter 0.3s ease',
      background: scrolled ? 'rgba(5,9,9,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
    }}>
      <a
        href="#"
        style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: '13px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          letterSpacing: '1px',
        }}
      >
        S—KONDURU
      </a>

      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        {['WORK', 'ABOUT', 'SKILLS'].map(item => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '4px',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              transition: 'color 0.18s ease',
              position: 'relative',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            {item}
          </a>
        ))}

        <a
          href="#contact"
          style={{
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '3px',
            color: 'var(--accent)',
            textTransform: 'uppercase',
            padding: '7px 16px',
            border: '1px solid var(--accent)',
            borderRadius: '2px',
            transition: 'all 0.18s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--accent)'
            e.currentTarget.style.color = 'var(--bg)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = 'var(--accent)'
          }}
        >
          HIRE ME
        </a>
      </div>
    </nav>
  )
}
