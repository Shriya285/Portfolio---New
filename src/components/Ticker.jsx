import { tickerItems } from '../data/content'

export default function Ticker() {
  const text = tickerItems.join('  ·  ') + '  ·  '
  const doubled = text + text

  return (
    <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
      <span style={{
        display: 'inline-block',
        animation: 'ticker-scroll 14s linear infinite',
        fontSize: '10px',
        fontWeight: 600,
        letterSpacing: '4px',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
      }}>
        {doubled}
      </span>
    </div>
  )
}
