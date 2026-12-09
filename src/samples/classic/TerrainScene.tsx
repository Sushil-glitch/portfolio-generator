import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

export default function TerrainScene() {
  const geo = useMemo(() => new THREE.PlaneGeometry(40, 28, 60, 42), [])
  useEffect(() => () => geo.dispose(), [geo])
  useFrame(({ clock, camera, pointer }) => {
    const t = clock.elapsedTime
    const pos = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i) + t * 1.4
      const valley = Math.min(1, Math.abs(x) / 8)
      pos.setZ(i, (Math.sin(x * 0.55) * Math.cos(y * 0.45) + Math.sin((x + y) * 0.23) * 1.4) * valley * 1.3)
    }
    pos.needsUpdate = true
    camera.position.x += (pointer.x * 1.6 - camera.position.x) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return (
    <>
      <fog attach="fog" args={['#04201f', 9, 24]} />
      <mesh geometry={geo} rotation-x={-Math.PI / 2} position={[0, -3.2, -4]}>
        <meshBasicMaterial color="#3df5c0" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh position={[4.5, 1.4, -11]}>
        <circleGeometry args={[3, 64]} />
        <meshBasicMaterial color="#ffb457" fog={false} transparent opacity={0.35} />
      </mesh>
    </>
  )
}
