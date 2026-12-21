import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { X, MessageCircle, Download, Loader2 } from 'lucide-react'
import ExpenseReport from './ExpenseReport'

const REPORT_WIDTH = 540

function ScaledReport({ data }) {
  const containerRef = useRef(null)
  const innerRef = useRef(null)
  const [scale, setScale] = useState(1)
  const [height, setHeight] = useState(0)

  useLayoutEffect(() => {
    function recalc() {
      if (!containerRef.current || !innerRef.current) return
      const containerWidth = containerRef.current.clientWidth
      const s = Math.min(1, containerWidth / REPORT_WIDTH)
      setScale(s)
      setHeight(innerRef.current.offsetHeight * s)
    }
    recalc()

    // Fallback-font metrics can measure shorter than the real webfont, so an
    // early recalc() locks in a too-small height. Re-measure once the
    // webfont swap settles so the fixed-height wrapper doesn't clip content.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(recalc)
    }

    const ro = new ResizeObserver(recalc)
    if (containerRef.current) ro.observe(containerRef.current)
    if (innerRef.current) ro.observe(innerRef.current)
    return () => ro.disconnect()
  }, [data])

  return (
    <div ref={containerRef} className="w-full">
      <div style={{ height }}>
        <div
          ref={innerRef}
          style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}
        >
          <ExpenseReport data={data} />
        </div>
      </div>
    </div>
  )
}

const STATUS_TEXT = {
  shared: {
    text: 'Shared — choose the +91 74183 71479 chat in WhatsApp to send it.',
    tone: 'text-whatsapp',
  },
  cancelled: { text: 'Share cancelled', tone: 'text-gray-400' },
  'whatsapp-opened': {
    text: 'Image downloaded and WhatsApp chat with +91 74183 71479 opened — tap 📎 to attach the downloaded photo.',
    tone: 'text-gray-500',
  },
  error: { text: 'Something went wrong sharing. You can still download the image.', tone: 'text-red-500' },
}

export default function ReportPreview({
  open,
  data,
  isGenerating,
  status,
  onClose,
  onShare,
  onDownload,
}) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  const statusInfo = status ? STATUS_TEXT[status] : null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40">
      <div className="w-full sm:max-w-[560px] sm:rounded-2xl bg-page rounded-t-2xl max-h-[92svh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-navy-800"
          >
            <X className="w-5 h-5" />
          </button>
          <p className="font-semibold text-navy-800 text-sm">Report Preview</p>
          <div className="w-9 h-9" />
        </div>

        <div className="overflow-y-auto px-4 py-4 flex-1">
          <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200 bg-white">
            <ScaledReport data={data} />
          </div>

          {statusInfo && (
            <p className={`text-xs text-center mt-3 ${statusInfo.tone}`}>{statusInfo.text}</p>
          )}
        </div>

        <div className="p-4 bg-white border-t border-gray-200 shrink-0">
          <p className="text-[11px] text-gray-400 text-center mb-2.5">
            Sends to WhatsApp · +91 74183 71479
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onDownload}
              disabled={isGenerating}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-navy-600 text-navy-600 font-semibold py-3.5 disabled:opacity-50"
            >
              <Download className="w-5 h-5" />
              Download
            </button>
            <button
              type="button"
              onClick={onShare}
              disabled={isGenerating}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-whatsapp active:bg-whatsapp-dark text-white font-semibold py-3.5 disabled:opacity-70"
            >
              {isGenerating ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <MessageCircle className="w-5 h-5" />
              )}
              Share on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
