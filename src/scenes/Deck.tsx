import { useFrame, useThree } from '@react-three/fiber'
import { useMotionValueEvent, type MotionValue } from 'motion/react'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { cards } from '../lib/cards'

const W = 768
const H = 960

export default function Deck({ name, progress, onPick }: { name: string; progress: MotionValue<number>; onPick: (id: string) => void }) {
  const refs = useRef<(THREE.Mesh | null)[]>([])
  const root = useRef<THREE.Group>(null)
  const hovered = useRef(-1)
  const { viewport, invalidate } = useThree()
  const wide = viewport.aspect > 1.05
  const targetPos = useMemo(() => new THREE.Vector3(), [])
  const cardGeo = useMemo(() => new THREE.PlaneGeometry(2.7, 3.375), [])

  useMotionValueEvent(progress, 'change', () => invalidate())

  const textures = useMemo(
    () =>
      cards.map(() => {
        const c = document.createElement('canvas')
        c.width = W
        c.height = H
        const tex = new THREE.CanvasTexture(c)
        tex.colorSpace = THREE.SRGBColorSpace
        tex.anisotropy = 8
        return tex
      }),
    [],
  )

  // Each card is a screenshot of a sample, with the visitor's name on a label
  useEffect(() => {
    let alive = true
    textures.forEach((tex, i) => {
      const img = new Image()
      img.onload = () => {
        if (!alive) return
        const g = (tex.image as HTMLCanvasElement).getContext('2d')!
        g.clearRect(0, 0, W, H)
        g.save()
        g.beginPath()
        g.roundRect(0, 0, W, H, 40)
        g.clip()
        g.drawImage(img, 0, 0, W, H)
        if (name.trim()) {
          g.fillStyle = '#ffc531'
          g.beginPath()
          g.roundRect(40, H - 150, W - 80, 108, 54)
          g.fill()
          g.fillStyle = '#0d0b2b'
          g.textAlign = 'center'
          g.font = '800 56px "Bricolage Grotesque Variable", sans-serif'
          g.fillText(name.trim(), W / 2, H - 76, W - 140)
        }
        g.restore()
        tex.needsUpdate = true
        invalidate()
      }
      img.src = cards[i].src
    })
    return () => {
      alive = false
      document.body.style.cursor = ''
    }
  }, [name, textures, invalidate])

  useEffect(() => {
    return () => {
      cardGeo.dispose()
      textures.forEach((t) => t.dispose())
    }
  }, [cardGeo, textures])

  useFrame(({ clock, pointer }) => {
    // 0 = fanned hand of cards, 1 = spinning ring
    const p = THREE.MathUtils.smoothstep(progress.get(), 0.08, 0.55)
    const spin = progress.get() * Math.PI * 2.2 + clock.elapsedTime * 0.12
    refs.current.forEach((m, i) => {
      if (!m) return
      const o = i - (cards.length - 1) / 2
      const lift = hovered.current === i ? 1 : 0
      const fan = { x: o * 0.55, y: -Math.abs(o) * 0.14 + Math.sin(clock.elapsedTime + i) * 0.06 + lift * 0.45, z: i * 0.08 + lift * 0.6, ry: -0.28, rz: -o * 0.085 }
      const a = (i / cards.length) * Math.PI * 2 + spin
      const ring = { x: Math.sin(a) * 3.6, y: Math.sin(a * 2) * 0.15 + lift * 0.3, z: Math.cos(a) * 3.6 - 2.4, ry: a, rz: 0 }
      const mix = (k: keyof typeof fan) => THREE.MathUtils.lerp(fan[k], ring[k], p)
      targetPos.set(mix('x'), mix('y'), mix('z'))
      m.position.lerp(targetPos, 0.12)
      m.rotation.y += (mix('ry') - m.rotation.y) * (p > 0.98 ? 1 : 0.12)
      m.rotation.z += (mix('rz') - m.rotation.z) * 0.12
    })
    const g = root.current!
    const s = wide ? THREE.MathUtils.lerp(1, 0.92, p) : Math.min(0.66, viewport.width / 7)
    g.scale.setScalar(s)
    g.position.x += ((wide ? THREE.MathUtils.lerp(viewport.width * 0.22, 0, p) : 0) - g.position.x) * 0.1
    g.position.y += ((wide ? THREE.MathUtils.lerp(-0.1, -0.55, p) : -viewport.height * 0.22) - g.position.y) * 0.1
    g.rotation.x = -pointer.y * 0.12
    g.rotation.y = pointer.x * 0.16
  })

  return (
    <group ref={root}>
      {cards.map((t, i) => (
        <mesh
          key={t.src}
          geometry={cardGeo}
          ref={(el) => void (refs.current[i] = el)}
          onPointerOver={(e) => {
            e.stopPropagation()
            hovered.current = i
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            hovered.current = -1
            document.body.style.cursor = ''
          }}
          onClick={(e) => {
            // Ignore clicks that were really on page controls above the canvas
            if ((e.nativeEvent.target as HTMLElement).closest('a,button,input,label,header')) return
            e.stopPropagation()
            document.body.style.cursor = ''
            onPick(t.id)
          }}
        >
          <meshBasicMaterial map={textures[i]} transparent alphaTest={0.5} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}
