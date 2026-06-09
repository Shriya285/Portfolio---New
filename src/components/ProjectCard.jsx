import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--bg-2)',
        border: `1px solid ${hovered ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: '4px',
        padding: '28px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        cursor: 'pointer',
        transition: 'all 0.18s ease',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
      }}
    >
      {/* Number */}
      <span style={{
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '3px',
        color: 'var(--text-muted)',
      }}>
        {project.id}
      </span>

      {/* Title */}
      <h3 style={{
        fontSize: '18px',
        fontWeight: 800,
        color: hovered ? 'var(--accent)' : 'var(--text-primary)',
        transition: 'color 0.18s ease',
        lineHeight: 1.2,
      }}>
        {project.title}
      </h3>

      {/* Accent line */}
      <div style={{
        width: '24px',
        height: '2px',
        background: 'var(--accent)',
        borderRadius: '1px',
      }} />

      {/* Description */}
      <p style={{
        fontSize: '14px',
        color: 'var(--text-mid)',
        lineHeight: 1.7,
        flex: 1,
      }}>
        {project.description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {project.tags.map(tag => (
          <span key={tag} style={{
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '2px',
            color: 'var(--text-mid)',
            background: 'var(--bg-3)',
            border: '1px solid var(--border)',
            borderRadius: '2px',
            padding: '4px 8px',
            textTransform: 'uppercase',
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Open link */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        marginTop: '4px',
      }}>
        <span style={{
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '3px',
          color: hovered ? 'var(--accent)' : 'var(--text-muted)',
          textTransform: 'uppercase',
          transition: 'color 0.18s ease',
        }}>
          Open Project
        </span>
        <span style={{
          color: hovered ? 'var(--accent)' : 'var(--text-muted)',
          transition: 'transform 0.18s ease, color 0.18s ease',
          transform: hovered ? 'translateX(4px)' : 'translateX(0)',
          display: 'inline-block',
          fontSize: '13px',
        }}>
          →
        </span>
      </div>
    </motion.div>
  )
}
