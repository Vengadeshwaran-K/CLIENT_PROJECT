import { CalendarDays } from 'lucide-react'
import { formatDisplayDate } from '../utils/formatDate'

const inputClass =
  'w-full rounded-xl bg-field border border-field-border text-navy-800 placeholder-gray-400 px-4 py-3.5 text-[15px] leading-tight focus:outline-none focus:ring-2 focus:ring-navy-400/30 transition'

const errorInputClass =
  'w-full rounded-xl bg-field border border-red-300 text-navy-800 placeholder-gray-400 px-4 py-3.5 text-[15px] leading-tight focus:outline-none focus:ring-2 focus:ring-red-300/40 transition'

const labelClass = 'block text-[13px] font-medium text-gray-500 mb-1.5'

export default function SiteDetails({ values, errors, onChange }) {
  return (
    <section className="mx-4 mt-4 rounded-2xl bg-white border border-gray-200 shadow-sm p-4">
      <h2 className="text-navy-600 font-bold uppercase tracking-wide text-sm mb-4">
        Site Details
      </h2>

      <div className="mb-4">
        <label className={labelClass} htmlFor="projectLocation">
          Project location
        </label>
        <input
          id="projectLocation"
          type="text"
          placeholder="Project name / village / place"
          value={values.projectLocation}
          onChange={(e) => onChange('projectLocation', e.target.value)}
          className={errors.projectLocation ? errorInputClass : inputClass}
        />
        {errors.projectLocation && (
          <p className="text-red-500 text-xs mt-1">{errors.projectLocation}</p>
        )}
      </div>

      <div className="mb-4">
        <label className={labelClass} htmlFor="surveyorName">
          Surveyor name
        </label>
        <input
          id="surveyorName"
          type="text"
          placeholder="Surveyor name"
          value={values.surveyorName}
          onChange={(e) => onChange('surveyorName', e.target.value)}
          className={errors.surveyorName ? errorInputClass : inputClass}
        />
        {errors.surveyorName && (
          <p className="text-red-500 text-xs mt-1">{errors.surveyorName}</p>
        )}
      </div>

      <div className="mb-4">
        <label className={labelClass} htmlFor="assistantSurveyor">
          Assistant surveyor name
        </label>
        <input
          id="assistantSurveyor"
          type="text"
          placeholder="Assistant surveyor name"
          value={values.assistantSurveyor}
          onChange={(e) => onChange('assistantSurveyor', e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="date">
          Date
        </label>
        <div className="relative">
          <div className={`${inputClass} flex items-center justify-between pointer-events-none`}>
            <span>{formatDisplayDate(values.date)}</span>
            <CalendarDays className="w-5 h-5 text-gray-400" />
          </div>
          <input
            id="date"
            type="date"
            value={values.date}
            onChange={(e) => onChange('date', e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
      </div>
    </section>
  )
}
