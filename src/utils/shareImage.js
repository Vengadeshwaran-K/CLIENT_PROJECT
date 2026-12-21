// Shares (or falls back to downloading) a generated report PNG blob.
// Must be invoked directly from a user-gesture handler (click) so the
// browser's transient user-activation is still valid when navigator.share runs.

export function blobToFile(blob, fileName) {
  return new File([blob], fileName, { type: 'image/png' })
}

export function canShareFile(file) {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  )
}

// Returns one of: 'shared' | 'cancelled' | 'unsupported' | 'error'
export async function shareReportFile(file, { title, text } = {}) {
  if (!canShareFile(file)) return 'unsupported'

  try {
    await navigator.share({ files: [file], title, text })
    return 'shared'
  } catch (err) {
    if (err && (err.name === 'AbortError' || /abort/i.test(err.message || ''))) {
      return 'cancelled'
    }
    return 'error'
  }
}

export const WHATSAPP_NUMBER = '917418371479'

// Opens the WhatsApp chat for a fixed number directly (native app on mobile,
// WhatsApp Web on desktop). wa.me cannot attach a locally generated file —
// that is a WhatsApp-enforced OS sandboxing limit on every platform, not
// something a website can bypass — so this only pre-fills a text message.
export function openWhatsAppChat(text) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
  window.open(url, '_blank', 'noopener')
}

export function downloadFile(blob, fileName) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
