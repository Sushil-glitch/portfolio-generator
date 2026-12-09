import { forwardRef, useEffect, useRef, useState } from 'react'

/** A real page rendered at screen size, then scaled to fit its box. */
const LiveFrame = forwardRef<HTMLIFrameElement, { src: string; width?: number; title: string; center?: boolean }>(function LiveFrame({ src, width = 1280, title, center }, ref) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(box.current!)
    return () => ro.disconnect()
  }, [])
  const scale = Math.min(1, size.w / width) || 0.4
  return (
    <div ref={box} className="live">
      <iframe ref={ref} src={src} title={title} loading="lazy" style={{ width, height: size.h / scale, transform: `scale(${scale})`, left: center ? Math.max(0, (size.w - width * scale) / 2) : 0 }} />
    </div>
  )
})

export default LiveFrame
