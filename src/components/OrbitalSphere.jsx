export default function OrbitalSphere() {
  const rings = [
    { size: 400, opacity: 0.05 },
    { size: 352, opacity: 0.07 },
    { size: 310, opacity: 0.10 },
    { size: 272, opacity: 0.13 },
    { size: 238, opacity: 0.17 },
    { size: 206, opacity: 0.21 },
    { size: 178, opacity: 0.28 },
  ]

  const fills = [
    { size: 320, bg: '#0a1a18' },
    { size: 270, bg: '#102420' },
    { size: 220, bg: '#153028' },
    { size: 172, bg: '#183030' },
    { size: 128, bg: '#1e3c38' },
    { size: 88,  bg: '#20403c' },
    { size: 52,  bg: '#264c48' },
  ]

  return (
    <div style={{
      position: 'absolute',
      right: '-80px',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '460px',
      height: '460px',
      pointerEvents: 'none',
      animation: 'float-sphere 8s ease-in-out infinite',
    }}>
      {/* Concentric ring borders */}
      {rings.map((r, i) => (
        <div key={i} style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: r.size,
          height: r.size,
          borderRadius: '50%',
          border: `1px solid rgba(39, 183, 165, ${r.opacity})`,
        }} />
      ))}

      {/* Filled sphere layers */}
      {fills.map((f, i) => (
        <div key={i} style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: f.size,
          height: f.size,
          borderRadius: '50%',
          background: f.bg,
        }} />
      ))}

      {/* Breathe glow center */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 60,
        height: 60,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(39,183,165,0.35) 0%, transparent 70%)',
        animation: 'breathe 5s ease-in-out infinite',
      }} />

      {/* Highlight ellipse */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-62%, -68%) rotate(-30deg)',
        width: 110,
        height: 60,
        borderRadius: '50%',
        background: 'rgba(39,183,165,0.09)',
        filter: 'blur(8px)',
      }} />

      {/* Spinning dashed ring 1 — clockwise */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: 340,
        height: 340,
        marginTop: -170,
        marginLeft: -170,
        borderRadius: '50%',
        border: '1px dashed rgba(39,183,165,0.22)',
        transformOrigin: 'center center',
        animation: 'spin-cw 30s linear infinite',
      }} />

      {/* Spinning dashed ring 2 — counter-clockwise */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: 390,
        height: 390,
        marginTop: -195,
        marginLeft: -195,
        borderRadius: '50%',
        border: '1px dashed rgba(39,183,165,0.12)',
        transformOrigin: 'center center',
        animation: 'spin-ccw 45s linear infinite',
      }} />

      {/* Outer ambient glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 420,
        height: 420,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(39,183,165,0.04) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />
    </div>
  )
}
