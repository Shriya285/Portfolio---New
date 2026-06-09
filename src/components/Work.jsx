import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/content'
import ProjectCard from './ProjectCard'

function ProjectRow({ project, index, isActive }) {
  const [hovered, setHovered] = useState(false)
  const active = isActive || hovered

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <a
        href={project.link}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'grid',
          gridTemplateColumns: '40px 1fr auto auto',
          alignItems: 'center',
          gap: '24px',
          padding: '18px 0',
          borderBottom: '1px solid var(--border)',
          background: hovered ? 'rgba(39,183,165,0.03)' : 'transparent',
          transition: 'background 0.18s ease',
          cursor: 'pointer',
        }}
      >
        {/* Number */}
        <span style={{
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '2px',
          color: active ? 'var(--accent)' : 'var(--text-muted)',
          transition: 'color 0.18s ease',
          fontVariantNumeric: 'tabular-nums',
        }}>
          {project.id}
        </span>

        {/* Title */}
        <span style={{
          fontSize: '16px',
          fontWeight: 700,
          color: active ? 'var(--accent)' : `rgba(240,250,248, ${index === 0 ? 1 : 0.45})`,
          transition: 'color 0.18s ease',
          letterSpacing: '-0.3px',
        }}>
          {project.title}
        </span>

        {/* Tags */}
        <span style={{
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '3px',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          display: 'none',
          gap: '12px',
        }}
          className="row-tags"
        >
          {project.tags.slice(0, 3).join(' · ')}
        </span>

        {/* Year + arrow */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{
            fontSize: '12px',
            fontWeight: 600,
            color: 'var(--gold)',
            letterSpacing: '1px',
          }}>
            {project.year}
          </span>
          <span style={{
            fontSize: '14px',
            color: active ? 'var(--accent)' : 'var(--text-muted)',
            transition: 'transform 0.18s ease, color 0.18s ease',
            transform: hovered ? 'translateX(5px)' : 'translateX(0)',
            display: 'inline-block',
          }}>
            →
          </span>
        </div>
      </a>
    </motion.div>
  )
}

export default function Work() {
  return (
    <section id="work" style={{ padding: '120px 0 100px' }}>
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: '8px',
          }}
        >
          <span className="label">Selected Work</span>
          <a
            href="#work"
            style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '3px',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              transition: 'color 0.18s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            VIEW ALL →
          </a>
        </motion.div>

        {/* Top rule */}
        <div style={{ borderTop: '1px solid var(--border)', marginBottom: '0' }} />

        {/* Project list */}
        {projects.map((project, i) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={i}
            isActive={i === 0}
          />
        ))}

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
          marginTop: '64px',
        }}
          className="cards-grid"
        >
          {projects.slice(0, 3).map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .row-tags { display: flex !important; }
        }
        @media (max-width: 768px) {
          .cards-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1100px) {
          .cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  )
}
