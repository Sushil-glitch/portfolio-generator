import { useFrame, useThree } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

const N = 11

export default function SkylineScene() {
  const ref = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const wide = useThree((s) => s.viewport.width > 8)

  useLayoutEffect(() => {
    const a = new THREE.Color('#1f2bd6')
    const b = new THREE.Color('#fff1c2')
    for (let i = 0; i < N * N; i++) ref.current!.setColorAt(i, (i * 7) % 11 < 3 ? b : a)
    ref.current!.instanceColor!.needsUpdate = true
  }, [])

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    for (let i = 0; i < N * N; i++) {
      const x = (i % N) - (N - 1) / 2
      const z = Math.floor(i / N) - (N - 1) / 2
      const near = Math.max(0, 2.6 - Math.hypot(x - pointer.x * 5, z + pointer.y * 5))
      const h = 0.4 + (Math.sin(Math.hypot(x, z) * 0.9 - t * 1.6) + 1) * 0.55 + near * 0.8
      dummy.position.set(x * 0.52, h / 2, z * 0.52)
      dummy.scale.set(0.42, h, 0.42)
      dummy.updateMatrix()
      ref.current!.setMatrixAt(i, dummy.matrix)
    }
    ref.current!.instanceMatrix.needsUpdate = true
  })

  return (
    <group position={wide ? [3.4, -1.5, 0] : [0, 0.7, -2]} rotation={[0.55, Math.PI / 4, 0]} scale={wide ? 0.85 : 0.58}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 8, 2]} intensity={2} />
      <instancedMesh ref={ref} args={[undefined, undefined, N * N]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial roughness={0.5} />
      </instancedMesh>
    </group>
  )
}
