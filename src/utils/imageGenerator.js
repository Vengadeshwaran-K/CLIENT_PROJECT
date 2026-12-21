import { toBlob } from 'html-to-image'

// Renders a DOM node to a PNG blob, upscaled to a sharp, high-pixel-ratio
// image suitable for sharing (report is authored at ~540px wide, captured
// at pixelRatio 2 to land close to the requested ~1080px output width).
export async function generateReportPng(node) {
  if (!node) throw new Error('Report node is not available')

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready
  }

  // Let the browser finish a paint cycle before capture, then measure the
  // node directly beforehand. html-to-image can otherwise lock in a stale
  // width/height (clipping the bottom of dynamically-sized content, e.g. a
  // wrapped pill or an "Others" detail line) if it measures before layout
  // has fully settled.
  await new Promise((resolve) => requestAnimationFrame(() => resolve()))
  await new Promise((resolve) => requestAnimationFrame(() => resolve()))

  const width = node.scrollWidth
  const height = node.scrollHeight

  const blob = await toBlob(node, {
    pixelRatio: 2,
    backgroundColor: '#ffffff',
    cacheBust: true,
    width,
    height,
    style: { width: `${width}px`, height: `${height}px` },
  })

  if (!blob) throw new Error('Could not generate report image')
  return blob
}
