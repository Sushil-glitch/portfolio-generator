import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

type Mood = 'rest' | 'winkL' | 'winkR' | 'kiss' | 'shock' | 'laugh' | 'angry' | 'hearts' | 'cross' | 'yawn'
const HAIR = ['#3b2218', '#ff6fae', '#4f7dff', '#e9c46a']
const SKIN = '#f6c7ac'
const INK = '#2a1712'

const heart = (() => {
  const s = new THREE.Shape()
  s.moveTo(0, -0.2)
  s.bezierCurveTo(-0.36, 0.02, -0.18, 0.28, 0, 0.1)
  s.bezierCurveTo(0.18, 0.28, 0.36, 0.02, 0, -0.2)
  return s
})()

/**
 * A real-time 3D character: no picture files. She sleeps until the cursor moves, then follows it,
 * blinks, reacts to hover and clicks, changes hair colour and stretches when pulled.
 */
export default function Character() {
  const root = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const eyes = useRef<(THREE.Group | null)[]>([])
  const open = useRef<(THREE.Group | null)[]>([])
  const shut = useRef<(THREE.Mesh | null)[]>([])
  const love = useRef<(THREE.Mesh | null)[]>([])
  const brows = useRef<(THREE.Mesh | null)[]>([])
  const mouths = useRef<Record<string, THREE.Mesh | null>>({})
  const { gl, invalidate } = useThree()
  const hair = useMemo(() => new THREE.MeshStandardMaterial({ color: HAIR[0], roughness: 0.55, side: THREE.DoubleSide }), [])
  useEffect(() => () => hair.dispose(), [hair])
  const s = useRef({ x: 0, y: 0, awake: false, last: 0, hover: 'rest' as Mood, mood: 'rest' as Mood, until: 0, blink: 3, colour: 0, drag: null as null | { x: number; y: number }, pull: { x: 0, y: 0 }, vel: { x: 0, y: 0 } })
  const clock = useThree((t) => t.clock)

  useEffect(() => {
    const st = s.current
    const react = (mood: Mood, secs: number) => {
      st.mood = mood
      st.until = clock.elapsedTime + secs
      invalidate()
    }
    const move = (e: PointerEvent) => {
      const r = gl.domElement.getBoundingClientRect()
      st.x = THREE.MathUtils.clamp((e.clientX - r.left - r.width / 2) / (window.innerWidth / 2), -1, 1)
      st.y = THREE.MathUtils.clamp(-(e.clientY - r.top - r.height / 2) / (window.innerHeight / 2), -1, 1)
      st.awake = true
      st.last = clock.elapsedTime
      invalidate()
    }
    const up = () => {
      if (!st.drag) return
      const far = Math.hypot(st.pull.x, st.pull.y)
      st.drag = null
      if (far > 0.12) react(far > 0.4 ? 'cross' : 'laugh', 1.4)
    }
    const drag = (e: PointerEvent) => {
      if (!st.drag) return
      st.pull.x = THREE.MathUtils.clamp((e.clientX - st.drag.x) / 260, -0.6, 0.6)
      st.pull.y = THREE.MathUtils.clamp(-(e.clientY - st.drag.y) / 260, -0.6, 0.6)
    }
    const over = (e: Event) => (e.target as Element).closest?.('.contact-btn') && react('hearts', 60)
    const out = (e: Event) => (e.target as Element).closest?.('.contact-btn') && react('laugh', 0.8)
    const events: [string, EventListener][] = [['pointermove', move as EventListener], ['pointermove', drag as EventListener], ['pointerup', up], ['pointercancel', up], ['pointerover', over], ['pointerout', out]]
    events.forEach(([t, f]) => window.addEventListener(t, f))
    return () => {
      events.forEach(([t, f]) => window.removeEventListener(t, f))
      document.body.style.cursor = ''
    }
  }, [gl, clock, invalidate])

  const zone = (mood: Mood, click: Mood | 'hair') => ({
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation()
      s.current.hover = mood
      document.body.style.cursor = 'grab'
    },
    onPointerOut: () => {
      s.current.hover = 'rest'
      document.body.style.cursor = ''
    },
    onPointerDown: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation()
      const st = s.current
      st.awake = true
      st.last = clock.elapsedTime
      st.drag = { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY }
      if (click === 'hair') hair.color.set(HAIR[(st.colour = (st.colour + 1) % HAIR.length)])
      else {
        st.mood = click
        st.until = clock.elapsedTime + 1.2
      }
      invalidate()
    },
  })

  useFrame(({ clock }, delta) => {
    const st = s.current
    const t = clock.elapsedTime
    const dt = Math.min(delta, 0.05)
    // After 30 quiet seconds she yawns
    if (st.awake && t - st.last > 30) {
      st.mood = 'yawn'
      st.until = t + 2.2
      st.last = t
    }
    const mood = st.drag && Math.hypot(st.pull.x, st.pull.y) > 0.08 ? 'shock' : t < st.until ? st.mood : st.hover
    if (t > st.blink + 0.13) st.blink = t + 2.2 + Math.random() * 3.4
    const blinking = t > st.blink

    // spring back after a pull
    for (const k of ['x', 'y'] as const) {
      if (!st.drag) {
        st.vel[k] += (-st.pull[k] * 190 - st.vel[k] * 9) * dt
        st.pull[k] += st.vel[k] * dt
      } else st.vel[k] = 0
    }
    root.current!.scale.set(1 + Math.abs(st.pull.x) * 0.35 - Math.abs(st.pull.y) * 0.15, 1 + Math.abs(st.pull.y) * 0.35 - Math.abs(st.pull.x) * 0.15, 1)
    root.current!.position.set(st.pull.x * 0.7, st.pull.y * 0.5 + Math.sin(t * 1.3) * 0.05, 0)

    const h = head.current!
    h.rotation.y += (st.x * 0.42 - h.rotation.y) * 0.08
    h.rotation.x += (-st.y * 0.24 - h.rotation.x) * 0.08
    h.rotation.z = st.pull.x * -0.12

    ;[-1, 1].forEach((side, i) => {
      const closed = !st.awake || blinking || mood === 'laugh' || mood === 'yawn' || (mood === 'winkL' && i === 0) || (mood === 'winkR' && i === 1)
      const loving = mood === 'hearts'
      open.current[i]!.visible = !closed && !loving
      shut.current[i]!.visible = closed && !loving
      love.current[i]!.visible = loving
      love.current[i]!.scale.setScalar(1 + Math.sin(t * 9) * 0.1)
      const iris = eyes.current[i]!
      iris.position.x += ((mood === 'cross' ? -side * 0.1 : st.x * 0.09) - iris.position.x) * 0.2
      iris.position.y += (st.y * 0.08 - iris.position.y) * 0.2
      const brow = brows.current[i]!
      brow.position.y = 0.52 + (mood === 'shock' || mood === 'hearts' ? 0.12 : 0)
      brow.rotation.z = Math.PI / 2 + (mood === 'angry' ? side * 0.38 : side * -0.08)
    })
    const shape = mood === 'shock' || mood === 'yawn' ? 'o' : mood === 'laugh' || mood === 'hearts' ? 'grin' : mood === 'kiss' ? 'kiss' : mood === 'angry' || mood === 'cross' ? 'frown' : 'smile'
    Object.entries(mouths.current).forEach(([k, m]) => m && (m.visible = k === shape))
    mouths.current.o?.scale.set(0.17, mood === 'yawn' ? 0.3 : 0.2, 0.08)
  })

  const skin = <meshStandardMaterial color={SKIN} roughness={0.6} />
  const ink = <meshStandardMaterial color={INK} roughness={0.4} />

  return (
    <group position-y={0.15} scale={1.12}>
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 4, 6]} intensity={1.7} />
      <pointLight position={[-5, 1, 2]} color="#b600a8" intensity={45} />
      <pointLight position={[5, -1, 1]} color="#ff8a3d" intensity={22} />
      <group ref={root}>
        <mesh position={[0, -1.7, -0.1]}>
          <cylinderGeometry args={[0.46, 0.52, 0.9, 32]} />
          {skin}
        </mesh>
        <mesh position={[0, -3.05, -0.25]} scale={[2.1, 1.15, 1.15]}>
          <sphereGeometry args={[1, 48, 32]} />
          <meshStandardMaterial color="#6a1fa8" roughness={0.8} />
        </mesh>
        <mesh position={[0, -2, -0.1]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.55, 0.16, 16, 48]} />
          <meshStandardMaterial color="#7d2bc0" roughness={0.8} />
        </mesh>

        <group ref={head}>
          {/* hair behind and on top */}
          <group scale={[1.03, 1.08, 1]} {...zone('rest', 'hair')}>
            <mesh material={hair}>
              <sphereGeometry args={[1.66, 64, 48, Math.PI / 2 + 0.98, Math.PI * 2 - 1.96, 0, Math.PI * 0.76]} />
            </mesh>
            <mesh material={hair}>
              <sphereGeometry args={[1.66, 64, 24, 0, Math.PI * 2, 0, Math.PI * 0.27]} />
            </mesh>
          </group>
          <mesh material={hair} position={[-0.48, 1.11, 1.02]} rotation={[-0.45, -0.25, 0.36]} scale={[0.95, 0.31, 0.34]}>
            <sphereGeometry args={[1, 32, 24]} />
          </mesh>
          <mesh material={hair} position={[0.72, 1.14, 0.9]} rotation={[-0.45, 0.4, -0.48]} scale={[0.68, 0.27, 0.32]}>
            <sphereGeometry args={[1, 32, 24]} />
          </mesh>

          <mesh scale={[1, 1.08, 0.95]} {...zone('rest', 'angry')}>
            <sphereGeometry args={[1.5, 64, 64]} />
            {skin}
          </mesh>

          {[-1, 1].map((side, i) => (
            <group key={side}>
              <group position={[side * 0.52, 0.04, 1.3]} rotation-y={side * 0.24} {...zone(i ? 'winkR' : 'winkL', 'shock')}>
                <group ref={(el) => void (open.current[i] = el)}>
                  <mesh scale={[0.27, 0.3, 0.13]}>
                    <sphereGeometry args={[1, 32, 24]} />
                    <meshStandardMaterial color="#fffaf7" roughness={0.25} />
                  </mesh>
                  <group ref={(el) => void (eyes.current[i] = el)}>
                    <mesh position-z={0.11} scale={[0.16, 0.18, 0.05]}>
                      <sphereGeometry args={[1, 32, 24]} />
                      <meshStandardMaterial color="#5a3322" roughness={0.15} />
                    </mesh>
                    <mesh position-z={0.15} scale={[0.085, 0.1, 0.025]}>
                      <sphereGeometry args={[1, 24, 16]} />
                      <meshBasicMaterial color="#120a08" />
                    </mesh>
                    <mesh position={[0.05, 0.065, 0.18]}>
                      <sphereGeometry args={[0.032, 12, 12]} />
                      <meshBasicMaterial color="#fff" />
                    </mesh>
                  </group>
                </group>
                <mesh ref={(el) => void (shut.current[i] = el)} position={[0, -0.12, 0.11]} rotation-z={Math.PI * 0.22}>
                  <torusGeometry args={[0.22, 0.032, 12, 32, Math.PI * 0.56]} />
                  {ink}
                </mesh>
                <mesh ref={(el) => void (love.current[i] = el)} position-z={0.14} visible={false}>
                  <shapeGeometry args={[heart]} />
                  <meshBasicMaterial color="#ff2e6e" />
                </mesh>
              </group>
              <mesh ref={(el) => void (brows.current[i] = el)} position={[side * 0.52, 0.52, 1.37]} rotation={[0, 0, Math.PI / 2]}>
                <capsuleGeometry args={[0.038, 0.3, 6, 12]} />
                <meshStandardMaterial color="#3b2218" />
              </mesh>
              <mesh position={[side * 0.86, -0.4, 1.09]} rotation-y={side * 0.62} scale={[0.22, 0.13, 0.05]}>
                <sphereGeometry args={[1, 24, 16]} />
                <meshStandardMaterial color="#ff8f8f" transparent opacity={0.45} />
              </mesh>
              <mesh material={hair} position={[side * 1.48, -0.52, 0.28]} rotation-z={side * -0.07} scale={[0.8, 1, 1]}>
                <capsuleGeometry args={[0.4, 1.25, 12, 24]} />
              </mesh>
              <mesh position={[side * 1.38, -0.66, 1.03]}>
                <sphereGeometry args={[0.13, 32, 24]} />
                <meshPhysicalMaterial color="#fff6f0" roughness={0.12} clearcoat={1} metalness={0.2} />
              </mesh>
            </group>
          ))}

          <mesh position={[0, -0.3, 1.44]} scale={[1, 0.85, 0.9]} {...zone('cross', 'cross')}>
            <sphereGeometry args={[0.12, 32, 24]} />
            <meshStandardMaterial color="#f0b597" roughness={0.55} />
          </mesh>

          <group {...zone('kiss', 'laugh')}>
            <mesh position={[0, -0.7, 1.28]} visible={false}>
              <planeGeometry />
            </mesh>
            <mesh position={[0, -0.7, 1.27]} scale={[0.4, 0.25, 0.1]}>
              <sphereGeometry args={[1, 16, 12]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
            <mesh ref={(el) => void (mouths.current.smile = el)} position={[0, -0.58, 1.34]} rotation={[0.35, 0, Math.PI * 1.22]}>
              <torusGeometry args={[0.24, 0.045, 12, 32, Math.PI * 0.56]} />
              <meshStandardMaterial color="#b8455a" />
            </mesh>
            <mesh ref={(el) => void (mouths.current.frown = el)} position={[0, -0.9, 1.29]} rotation={[0.35, 0, Math.PI * 0.22]} visible={false}>
              <torusGeometry args={[0.24, 0.045, 12, 32, Math.PI * 0.56]} />
              <meshStandardMaterial color="#b8455a" />
            </mesh>
            <mesh ref={(el) => void (mouths.current.grin = el)} position={[0, -0.62, 1.32]} rotation={[0.35, 0, Math.PI]} visible={false}>
              <circleGeometry args={[0.27, 32, 0, Math.PI]} />
              <meshBasicMaterial color="#8c2436" />
            </mesh>
            <mesh ref={(el) => void (mouths.current.o = el)} position={[0, -0.72, 1.29]} visible={false}>
              <sphereGeometry args={[1, 24, 16]} />
              <meshBasicMaterial color="#6e1a2a" />
            </mesh>
            <mesh ref={(el) => void (mouths.current.kiss = el)} position={[0, -0.69, 1.34]} visible={false}>
              <torusGeometry args={[0.075, 0.05, 12, 24]} />
              <meshStandardMaterial color="#c23d5c" />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  )
}
