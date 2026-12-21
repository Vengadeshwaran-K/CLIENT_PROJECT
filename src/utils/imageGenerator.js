import { toBlob } from 'html-to-image'

// Renders a DOM node to a PNG blob, upscaled to a sharp, high-pixel-ratio
// image suitable for sharing (report is authored at ~540px wide, captured
// at pixelRatio 2 to land close to the requested ~1080px output width).
export async function generateReportPng(node) {
  if (!node) throw new Error('Report node is not available')

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready
  }

  // Let the browser finish a paint cycle before capture.
  await new Promise((resolve) => requestAnimationFrame(() => resolve()))

  const blob = await toBlob(node, {
    pixelRatio: 2,
    backgroundColor: '#ffffff',
    cacheBust: true,
  })

  if (!blob) throw new Error('Could not generate report image')
  return blob
}
