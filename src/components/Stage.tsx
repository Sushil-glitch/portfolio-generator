import { Canvas, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <div className="stage-fallback" /> : this.props.children
  }
}

function EventGate({ visible }: { visible: boolean }) {
  const { events, setEvents } = useThree()
  useEffect(() => {
    setEvents({ enabled: visible })
    if (visible) events.connect?.(document.documentElement)
    else events.disconnect?.()
  }, [visible, events, setEvents])
  return null
}

/** Canvas wrapper: pauses off screen, disables offscreen pointer events, respects reduced motion. */
export default function Stage({ children, camera = [0, 0, 9] }: { children: ReactNode; camera?: [number, number, number] }) {
  const host = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [lost, setLost] = useState(false)
  const still = useReducedMotion()

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (host.current) io.observe(host.current)
    return () => io.disconnect()
  }, [])

  if (lost) return <div className="stage" aria-hidden="true"><div className="stage-fallback" /></div>

  return (
    <div ref={host} className="stage" aria-hidden="true">
      <Boundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: camera, fov: 42 }}
          frameloop={still ? 'demand' : visible ? 'always' : 'never'}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          eventSource={document.documentElement}
          eventPrefix="client"
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault()
              setLost(true)
            }, { once: true })
          }}
        >
          <EventGate visible={visible} />
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      </Boundary>
    </div>
  )
}
