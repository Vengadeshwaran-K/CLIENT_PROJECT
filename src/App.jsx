import { useRef, useState } from 'react'
import Header from './components/Header'
import SiteDetails from './components/SiteDetails'
import WorkTypeSelector from './components/WorkTypeSelector'
import ExpenseSection from './components/ExpenseSection'
import ShareButton from './components/ShareButton'
import ExpenseReport from './components/ExpenseReport'
import ReportPreview from './components/ReportPreview'
import { todayISO, formatReportDate, formatFileDate } from './utils/formatDate'
import { parseAmount } from './utils/formatCurrency'
import { generateReportPng } from './utils/imageGenerator'
import {
  blobToFile,
  shareReportFile,
  downloadFile,
  openWhatsAppChat,
} from './utils/shareImage'

const initialForm = {
  projectLocation: '',
  surveyorName: '',
  assistantSurveyor: '',
  date: todayISO(),
  workType: '',
  food: '',
  travel: '',
  fuel: '',
  others: '',
  othersDetail: '',
}

export default function App() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [showPreview, setShowPreview] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [shareStatus, setShareStatus] = useState(null)
  const [reportBlob, setReportBlob] = useState(null)

  const captureRef = useRef(null)

  const total =
    parseAmount(form.food) +
    parseAmount(form.travel) +
    parseAmount(form.fuel) +
    parseAmount(form.others)

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function selectWorkType(type) {
    setForm((prev) => ({ ...prev, workType: type }))
    setErrors((prev) => ({ ...prev, workType: undefined }))
  }

  function validate() {
    const next = {}
    if (!form.projectLocation.trim()) next.projectLocation = 'Project location is required'
    if (!form.surveyorName.trim()) next.surveyorName = 'Surveyor name is required'
    if (!form.workType) next.workType = 'Please select a type of work'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function reportData() {
    return {
      projectLocation: form.projectLocation.trim(),
      surveyorName: form.surveyorName.trim(),
      assistantSurveyor: form.assistantSurveyor.trim(),
      dateReport: formatReportDate(form.date),
      workType: form.workType,
      food: form.food,
      travel: form.travel,
      fuel: form.fuel,
      others: form.others,
      othersDetail: form.othersDetail.trim(),
      total,
    }
  }

  async function generateAndCache() {
    const blob = await generateReportPng(captureRef.current)
    setReportBlob(blob)
    return blob
  }

  // Tapping the main Share button just renders the report and opens the
  // preview page — no auto-share attempt. The preview page is where the
  // user explicitly picks Download or Share on WhatsApp.
  async function handleShareClick() {
    if (!validate()) return
    setShowPreview(true)
    setShareStatus(null)
    setIsGenerating(true)
    try {
      await generateAndCache()
    } catch (err) {
      setShareStatus('error')
    } finally {
      setIsGenerating(false)
    }
  }

  // Tries the native share sheet (image arrives as a real attachment once the
  // user picks WhatsApp and the +91 74183 71479 chat inside it). If the
  // browser can't share files at all, falls back to downloading the PNG and
  // opening that exact WhatsApp chat directly so the user only has to tap the
  // attach icon once — no website can push a file into WhatsApp with zero taps.
  async function handleWhatsAppShare() {
    setIsGenerating(true)
    setShareStatus(null)
    try {
      const fileName = `SESI_Expense_Report_${formatFileDate(form.date)}.png`
      const blob = reportBlob || (await generateAndCache())
      const file = blobToFile(blob, fileName)
      const result = await shareReportFile(file, {
        title: 'SESI Daily Site Expense Report',
        text: `SESI Daily Site Expense Report – ${form.projectLocation}`,
      })

      if (result === 'unsupported') {
        downloadFile(blob, fileName)
        openWhatsAppChat(
          `SESI Daily Site Expense Report for ${form.projectLocation || 'site'} — image downloaded, tap 📎 to attach it here.`,
        )
        setShareStatus('whatsapp-opened')
      } else {
        setShareStatus(result)
      }
    } catch (err) {
      setShareStatus('error')
    } finally {
      setIsGenerating(false)
    }
  }

  async function handleDownload() {
    setIsGenerating(true)
    try {
      const blob = reportBlob || (await generateAndCache())
      downloadFile(blob, `SESI_Expense_Report_${formatFileDate(form.date)}.png`)
    } catch (err) {
      setShareStatus('error')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-svh bg-page pb-4">
      <Header />

      <SiteDetails
        values={form}
        errors={errors}
        onChange={updateField}
      />

      <WorkTypeSelector
        value={form.workType}
        onChange={selectWorkType}
        error={errors.workType}
      />

      <ExpenseSection values={form} onChange={updateField} total={total} />

      <ShareButton onClick={handleShareClick} isGenerating={isGenerating && !showPreview} />

      <ReportPreview
        open={showPreview}
        data={reportData()}
        isGenerating={isGenerating}
        status={shareStatus}
        onClose={() => setShowPreview(false)}
        onShare={handleWhatsAppShare}
        onDownload={handleDownload}
      />

      {/* Off-screen node captured for PNG generation — always rendered so
          html-to-image can rasterize current form data on demand. */}
      <div style={{ position: 'fixed', top: 0, left: -10000, pointerEvents: 'none' }}>
        <ExpenseReport ref={captureRef} data={reportData()} />
      </div>
    </div>
  )
}
