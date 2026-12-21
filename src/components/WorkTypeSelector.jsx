const WORK_TYPES = [
  'Topographic Survey',
  'Boundary Marking',
  'Boundary Fixing',
  'Solar Site',
  'FMB Work',
]

export default function WorkTypeSelector({ value, onChange, error }) {
  return (
    <section className="mx-4 mt-4 rounded-2xl bg-white border border-gray-200 shadow-sm p-4">
      <h2 className="text-navy-600 font-bold uppercase tracking-wide text-sm mb-4">
        Type of Work (tap to select)
      </h2>

      <div className="flex flex-wrap gap-2.5">
        {WORK_TYPES.map((type) => {
          const selected = value === type
          return (
            <button
              key={type}
              type="button"
              onClick={() => onChange(type)}
              className={
                selected
                  ? 'px-4 py-2.5 rounded-full text-sm font-medium bg-navy-600 text-white border border-navy-600 transition-colors duration-150'
                  : 'px-4 py-2.5 rounded-full text-sm font-medium bg-pill text-gray-600 border border-pill-border transition-colors duration-150'
              }
            >
              {type}
            </button>
          )
        })}
      </div>
      {error && <p className="text-red-500 text-xs mt-3">{error}</p>}
    </section>
  )
}
