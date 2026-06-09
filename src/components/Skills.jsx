import { useState } from 'react'
import { motion } from 'framer-motion'
import { skills } from '../data/content'

function SkillChip({ skill, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--bg-2)',
        border: `1px solid ${hovered ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: '6px',
        padding: '14px 16px',
        cursor: 'default',
        transition: 'border-color 0.18s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
        <div style={{
          width: '7px',
          height: '7px',
          borderRadius: '50%',
          background: skill.color,
          flexShrink: 0,
          opacity: hovered ? 1 : 0.75,
          transition: 'opacity 0.18s ease',
          boxShadow: hovered ? `0 0 6px ${skill.color}88` : 'none',
        }} />
        <span style={{
          fontSize: '13px',
          fontWeight: 700,
          color: 'var(--text-primary)',
        }}>
          {skill.name}
        </span>
      </div>
      <span style={{
        fontSize: '10px',
        fontWeight: 600,
        letterSpacing: '2px',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        marginLeft: '15px',
      }}>
        {skill.category}
      </span>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" style={{
      padding: '120px 0',
      borderTop: '1px solid var(--border)',
    }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '48px' }}
        >
          <span className="label">Tech Stack</span>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '12px',
        }}>
          {skills.map((skill, i) => (
            <SkillChip key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
