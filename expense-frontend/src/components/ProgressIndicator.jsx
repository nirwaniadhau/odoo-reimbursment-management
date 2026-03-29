export default function ProgressIndicator({ steps = [], currentStep }) {
  const currentIndex = steps.findIndex((s) => s.toLowerCase() === (currentStep || '').toLowerCase())

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
      {steps.map((step, index) => {
        const done = index < currentIndex
        const active = index === currentIndex
        const backgroundColor = done ? '#16a34a' : active ? '#4f46e5' : '#d1d5db'
        const color = done || active ? 'white' : '#374151'
        return (
          <span key={step} style={{
            fontSize: '0.72rem',
            padding: '0.25rem 0.5rem',
            borderRadius: '999px',
            backgroundColor,
            color,
            fontWeight: active ? 700 : 500,
          }}>
            {step}
          </span>
        )
      })}
    </div>
  )
}