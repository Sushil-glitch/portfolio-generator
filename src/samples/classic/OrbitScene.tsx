import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, Mesh } from 'three'

export default function OrbitScene({ count }: { count: number }) {
  const system = useRef<Group>(null)
  const core = useRef<Mesh>(null)
  const arms = useRef<(Group | null)[]>([])
  const wide = useThree((s) => s.viewport.width > 8)

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    arms.current.forEach((arm, i) => arm && (arm.rotation.y = i * 2.4 + t * (0.55 - i * 0.045)))
    core.current!.rotation.set(t * 0.2, t * 0.3, 0)
    system.current!.rotation.set(0.42 - pointer.y * 0.2, pointer.x * 0.35, -0.18)
  })

  return (
    <group ref={system} position={wide ? [2.4, 0, 0] : [0, 1.7, 0]} scale={wide ? 0.95 : 0.52}>
      <ambientLight intensity={0.6} />
      <pointLight intensity={60} color="#ff5c9a" />
      <directionalLight position={[4, 5, 6]} intensity={1.5} />
      <mesh ref={core}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial color="#ff5c9a" emissive="#ff2e7a" emissiveIntensity={0.55} flatShading />
      </mesh>
      <mesh scale={1.45}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#7ce7ff" wireframe transparent opacity={0.22} />
      </mesh>
      {Array.from({ length: Math.min(8, Math.max(3, count)) }, (_, i) => {
        const r = 2 + i * 0.34
        return (
          <group key={i}>
            <mesh rotation-x={Math.PI / 2}>
              <torusGeometry args={[r, 0.008, 6, 128]} />
              <meshBasicMaterial color="#7ce7ff" transparent opacity={0.25} />
            </mesh>
            <group ref={(el) => void (arms.current[i] = el)}>
              <mesh position-x={r}>
                <sphereGeometry args={[0.12 + (i % 3) * 0.06, 24, 24]} />
                <meshStandardMaterial color={['#7ce7ff', '#ffc531', '#b99bff'][i % 3]} roughness={0.2} metalness={0.4} />
              </mesh>
            </group>
          </group>
        )
      })}
    </group>
  )
}
