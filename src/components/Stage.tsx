import { Canvas } from '@react-three/fiber'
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

/** Canvas wrapper: pauses off screen, respects reduced motion, survives missing WebGL. */
export default function Stage({ children, camera = [0, 0, 9] }: { children: ReactNode; camera?: [number, number, number] }) {
  const host = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const still = useReducedMotion()

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (host.current) io.observe(host.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={host} className="stage" aria-hidden="true">
      <Boundary>
        <Canvas
          dpr={[1, 1.6]}
          camera={{ position: camera, fov: 42 }}
          frameloop={still ? 'demand' : visible ? 'always' : 'never'}
          eventSource={document.documentElement}
          eventPrefix="client"
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      </Boundary>
    </div>
  )
}
