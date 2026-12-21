import { formatINR } from '../utils/formatCurrency'

const ROWS = [
  { key: 'food', label: 'Food expense' },
  { key: 'travel', label: 'Travel expense' },
  { key: 'fuel', label: 'Fuel expense' },
  { key: 'others', label: 'Others' },
]

function blockNegativeKey(e) {
  if (e.key === '-' || e.key === 'e' || e.key === 'E') {
    e.preventDefault()
  }
}

export default function ExpenseSection({ values, onChange, total }) {
  return (
    <section className="mx-4 mt-4 rounded-2xl bg-white border border-gray-200 shadow-sm p-4">
      <h2 className="text-navy-600 font-bold uppercase tracking-wide text-sm mb-4">
        Expenses (₹)
      </h2>

      <div className="space-y-4">
        {ROWS.map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between gap-4">
            <span className="text-[15px] text-navy-800">{label}</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="0"
              value={values[key]}
              onKeyDown={blockNegativeKey}
              onChange={(e) => {
                const v = e.target.value
                if (v === '' || Number(v) >= 0) onChange(key, v)
              }}
              className="w-32 rounded-xl bg-field border border-field-border text-navy-800 text-right px-3 py-2.5 text-[15px] focus:outline-none focus:ring-2 focus:ring-navy-400/30"
            />
          </div>
        ))}
      </div>

      <div className="mt-4">
        <label className="block text-[13px] font-medium text-gray-500 mb-1.5">
          Others – details (optional)
        </label>
        <input
          type="text"
          placeholder="What was the other expense?"
          value={values.othersDetail}
          onChange={(e) => onChange('othersDetail', e.target.value)}
          className="w-full rounded-xl bg-field border border-field-border text-navy-800 placeholder-gray-400 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-navy-400/30"
        />
      </div>

      <div className="border-t border-dashed border-gray-300 mt-5 pt-4 flex items-center justify-between">
        <span className="font-bold text-navy-600 text-lg">Total</span>
        <span className="font-bold text-navy-600 text-lg">{formatINR(total)}</span>
      </div>
    </section>
  )
}
