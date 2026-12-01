/**
 * 3D studio models used to render the site's product "photography".
 * Dev-only — rendered to transparent WebP by scripts/render-shots.mjs.
 */
import { useMemo } from 'react'
import * as THREE from 'three'
import { MeshTransmissionMaterial } from '@react-three/drei'

const IVORY = new THREE.Color('#FFF6E0')

// ———————————————————— label texture ————————————————————
export function useLabel(name: string, sub: string, w = 1024, h = 640, shape: 'band' | 'panel' = 'band') {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 16
    const draw = () => {
      const g = c.getContext('2d')!
      g.clearRect(0, 0, w, h)
      // cream paper
      const grd = g.createLinearGradient(0, 0, 0, h)
      grd.addColorStop(0, '#F7EBD2')
      grd.addColorStop(1, '#EBD8B4')
      g.fillStyle = grd
      if (shape === 'panel') {
        g.beginPath()
        g.roundRect(8, 8, w - 16, h - 16, 40)
        g.fill()
      } else g.fillRect(0, 0, w, h)
      for (let i = 0; i < 1600; i++) {
        g.fillStyle = `rgba(110,70,20,${Math.random() * 0.045})`
        g.fillRect(Math.random() * w, Math.random() * h, Math.random() * 4, 1)
      }
      // gold foil frame
      g.strokeStyle = '#C9962B'
      g.lineWidth = 5
      if (shape === 'panel') {
        g.beginPath()
        g.roundRect(30, 30, w - 60, h - 60, 26)
        g.stroke()
      } else {
        g.strokeRect(26, 26, w - 52, h - 52)
      }
      const cx = w / 2
      // black oval logo with gold ring (after the real mark)
      const oy = h * 0.34
      const ow = Math.min(w * 0.2, 190)
      g.save()
      g.translate(cx, oy)
      g.beginPath()
      g.ellipse(0, 0, ow, ow * 0.74, 0, 0, Math.PI * 2)
      g.fillStyle = '#141009'
      g.fill()
      const ring = g.createLinearGradient(-ow, -ow, ow, ow)
      ring.addColorStop(0, '#F6D47A')
      ring.addColorStop(0.5, '#B8851F')
      ring.addColorStop(1, '#F2C14E')
      g.lineWidth = 9
      g.strokeStyle = ring
      g.stroke()
      // honeycomb hint
      g.strokeStyle = 'rgba(242,193,78,.12)'
      g.lineWidth = 2
      for (let yy = -2; yy <= 2; yy++)
        for (let xx = -3; xx <= 3; xx++) {
          const hx = xx * 34 + (yy % 2 ? 17 : 0)
          const hy = yy * 30
          if ((hx * hx) / (ow * ow) + (hy * hy) / (ow * ow * 0.5) > 0.8) continue
          g.beginPath()
          for (let k = 0; k < 6; k++) {
            const a = (Math.PI / 3) * k + Math.PI / 6
            g.lineTo(hx + 17 * Math.cos(a), hy + 17 * Math.sin(a))
          }
          g.closePath()
          g.stroke()
        }
      const gold = g.createLinearGradient(0, -ow * 0.5, 0, ow * 0.6)
      gold.addColorStop(0, '#FBE3A0')
      gold.addColorStop(0.5, '#E0A21B')
      gold.addColorStop(1, '#B8801A')
      g.fillStyle = gold
      g.textAlign = 'center'
      g.font = `italic 600 ${ow * 0.42}px "Fraunces Variable", Georgia, serif`
      g.fillText('Golden', -4, ow * 0.06)
      g.fillText('Honey', 8, ow * 0.5)
      // tiny bee
      g.beginPath()
      g.ellipse(0, -ow * 0.46, ow * 0.09, ow * 0.06, 0, 0, Math.PI * 2)
      g.fill()
      g.restore()
      // product name
      g.fillStyle = '#17130C'
      g.textAlign = 'center'
      const fs = name.length > 18 ? h * 0.075 : h * 0.095
      g.font = `500 ${fs}px "Fraunces Variable", Georgia, serif`
      g.fillText(name, cx, h * 0.7)
      g.fillStyle = '#7A5A2A'
      g.font = `600 ${h * 0.036}px "General Sans", sans-serif`
      g.fillText(sub.toUpperCase().split('').join(' '), cx, h * 0.8)
      g.fillStyle = '#8A5A00'
      g.font = `500 ${h * 0.032}px "General Sans", sans-serif`
      g.fillText('100% NATURAL  ·  RAW  ·  EAST GODAVARI', cx, h * 0.88)
      tex.needsUpdate = true
    }
    draw()
    document.fonts?.ready.then(draw)
    return tex
  }, [name, sub, w, h, shape])
}

// ———————————————————— materials ————————————————————
export function Glass({ hq = true }: { hq?: boolean }) {
  return hq ? (
    <MeshTransmissionMaterial backside backsideThickness={0.15} samples={6} resolution={768} thickness={0.12} roughness={0.02} ior={1.5} chromaticAberration={0.035} anisotropicBlur={0.05} distortion={0} color="#ffffff" background={IVORY} />
  ) : (
    <meshPhysicalMaterial transmission={1} thickness={0.15} roughness={0.03} ior={1.5} color="#ffffff" />
  )
}

export function Honey({ tint }: { tint: string }) {
  const c = new THREE.Color(tint)
  const deep = c.clone().lerp(new THREE.Color('#8A4A08'), 0.35)
  const glow = c.clone().multiplyScalar(0.22)
  return (
    <MeshTransmissionMaterial
      samples={8}
      resolution={1024}
      thickness={0.9}
      roughness={0.06}
      ior={1.49}
      chromaticAberration={0.02}
      color={c}
      attenuationColor={deep}
      attenuationDistance={5}
      emissive={glow}
      background={new THREE.Color('#FFE9B8')}
      clearcoat={1}
      clearcoatRoughness={0.05}
    />
  )
}

// ———————————————————— round jar ————————————————————
export function RoundJar({ tint, name, sub, lid = true, level = 0.82, scale = 1 }: { tint: string; name: string; sub: string; lid?: boolean; level?: number; scale?: number }) {
  const label = useLabel(name, sub)
  const glass = useMemo(() => {
    const pts = [[0, -1.2], [0.8, -1.2], [0.92, -1.14], [0.97, -1.0], [0.97, 0.78], [0.94, 0.95], [0.84, 1.06], [0.76, 1.12], [0.76, 1.32], [0.72, 1.32], [0.72, 1.14], [0.8, 1.06], [0.9, 0.94], [0.93, 0.78], [0.93, -1.0], [0.88, -1.12], [0.78, -1.16], [0, -1.16]]
    return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 128)
  }, [])
  const top = -1.16 + level * 2.1
  const honey = useMemo(() => {
    const pts = [[0, -1.155], [0.78, -1.155], [0.875, -1.11], [0.925, -0.99], [0.925, top], [0, top + 0.015]]
    return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 128)
  }, [top])
  return (
    <group scale={scale}>
      <mesh geometry={glass} castShadow>
        <Glass />
      </mesh>
      <mesh geometry={honey}>
        <Honey tint={tint} />
      </mesh>
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.975, 0.975, 1.05, 128, 1, true, -1.15, 2.3]} />
        <meshStandardMaterial map={label} roughness={0.75} />
      </mesh>
      {lid && <Lid y={1.42} r={0.86} />}
    </group>
  )
}

export function Lid({ y, r, position, rotation }: { y: number; r: number; position?: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group position={position ?? [0, y, 0]} rotation={rotation}>
      <mesh castShadow>
        <cylinderGeometry args={[r, r, 0.36, 96]} />
        <meshPhysicalMaterial color="#120E08" roughness={0.32} metalness={0.2} clearcoat={0.8} clearcoatRoughness={0.25} />
      </mesh>
      {/* knurled ridges */}
      {Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * (r + 0.004), 0.02, Math.sin(a) * (r + 0.004)]} rotation={[0, -a, 0]}>
            <boxGeometry args={[0.012, 0.26, 0.02]} />
            <meshStandardMaterial color="#060403" roughness={0.6} />
          </mesh>
        )
      })}
      <mesh position={[0, -0.155, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[r + 0.002, 0.03, 16, 128]} />
        <meshStandardMaterial color="#E0A21B" metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.181, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[r * 0.98, 96]} />
        <meshPhysicalMaterial color="#17120A" roughness={0.25} clearcoat={1} />
      </mesh>
    </group>
  )
}

// ———————————————————— hexagonal jar ————————————————————
function roundedHex(r: number, round: number) {
  const s = new THREE.Shape()
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i
    return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r)
  })
  for (let i = 0; i < 6; i++) {
    const p = pts[i]
    const prev = pts[(i + 5) % 6]
    const next = pts[(i + 1) % 6]
    const a = p.clone().lerp(prev, round)
    const b = p.clone().lerp(next, round)
    if (i === 0) s.moveTo(a.x, a.y)
    else s.lineTo(a.x, a.y)
    s.quadraticCurveTo(p.x, p.y, b.x, b.y)
  }
  s.closePath()
  return s
}

export function HexJar({ tint, name, sub, lid = true, level = 0.8 }: { tint: string; name: string; sub: string; lid?: boolean; level?: number }) {
  const label = useLabel(name, sub, 900, 900, 'panel')
  const H = 2.3
  const glass = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedHex(1.15, 0.1), { depth: H, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.08, bevelSegments: 6, curveSegments: 16 })
    g.rotateX(-Math.PI / 2)
    g.translate(0, -1.2, 0)
    return g
  }, [])
  const honey = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedHex(1.07, 0.11), { depth: (H - 0.1) * level, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 16 })
    g.rotateX(-Math.PI / 2)
    g.translate(0, -1.14, 0)
    return g
  }, [level])
  // flat face toward camera: hex vertices at 0°, so faces at ±30° … rotate 30° about Y? (vertex at +x) → face normal at 30°; rotate so a face looks at +z
  return (
    <group rotation={[0, 0.14, 0]}>
      <mesh geometry={glass} castShadow>
        <Glass />
      </mesh>
      <mesh geometry={honey}>
        <Honey tint={tint} />
      </mesh>
      {/* neck */}
      <mesh position={[0, H - 1.05, 0]}>
        <cylinderGeometry args={[0.62, 0.7, 0.26, 96, 1, true]} />
        <Glass hq={false} />
      </mesh>
      {/* front label panel */}
      <group>
        <mesh position={[0, -0.02, 1.15 * Math.cos(Math.PI / 6) + 0.13]} renderOrder={10}>
          <planeGeometry args={[1.42, 1.42]} />
          <meshStandardMaterial map={label} roughness={0.7} alphaTest={0.5} />
        </mesh>
      </group>
      {lid && <Lid y={H - 0.72} r={0.74} />}
    </group>
  )
}

// ———————————————————— dipper + honey stream ————————————————————
export function Dipper({ tint = '#E4A52A', coated = true }: { tint?: string; coated?: boolean }) {
  const wood = useMemo(() => {
    const pts: Array<[number, number]> = [[0, -0.62], [0.08, -0.6]]
    for (let i = 0; i < 6; i++) {
      const y = -0.56 + i * 0.1
      pts.push([0.2 - Math.abs(i - 2.5) * 0.012, y], [0.2 - Math.abs(i - 2.5) * 0.012, y + 0.05], [0.12, y + 0.065], [0.12, y + 0.09])
    }
    pts.push([0.06, 0.06], [0.055, 2.4], [0.075, 2.48], [0.075, 2.62], [0, 2.66])
    return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 64)
  }, [])
  const coat = useMemo(() => {
    const pts: Array<[number, number]> = [[0, -0.7], [0.12, -0.66], [0.215, -0.5], [0.22, -0.22], [0.17, -0.05], [0, 0]]
    return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 64)
  }, [])
  return (
    <group>
      <mesh geometry={wood} castShadow>
        <meshPhysicalMaterial color="#A56B35" roughness={0.55} clearcoat={0.3} sheen={0.3} sheenColor="#e8b886" />
      </mesh>
      {coated && (
        <mesh geometry={coat}>
          <Honey tint={tint} />
        </mesh>
      )}
    </group>
  )
}

export function Stream({ from, to, tint = '#E4A52A', radius = 0.045 }: { from: [number, number, number]; to: [number, number, number]; tint?: string; radius?: number }) {
  const geo = useMemo(() => {
    const a = new THREE.Vector3(...from)
    const b = new THREE.Vector3(...to)
    const mid = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0.02, 0, 0))
    const curve = new THREE.CatmullRomCurve3([a, a.clone().lerp(mid, 0.4), mid, b])
    const g = new THREE.TubeGeometry(curve, 80, radius, 24, false)
    // taper: thinner in the middle like a real honey thread
    const pos = g.attributes.position
    const v = new THREE.Vector3()
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i)
      const t = (a.y - v.y) / (a.y - b.y)
      const k = 0.55 + 0.45 * Math.pow(Math.abs(t - 0.5) * 2, 1.6)
      const p = curve.getPointAt(Math.min(1, Math.max(0, t)))
      v.sub(p).multiplyScalar(k).add(p)
      pos.setXYZ(i, v.x, v.y, v.z)
    }
    return g
  }, [from, to, radius])
  return (
    <mesh geometry={geo}>
      <Honey tint={tint} />
    </mesh>
  )
}

// ———————————————————— honeycomb ————————————————————
export function Honeycomb({ cols = 5, rows = 4, tint = '#E4A52A' }: { cols?: number; rows?: number; tint?: string }) {
  const r = 0.2
  const w = Math.sqrt(3) * r
  const cells: Array<[number, number, number]> = []
  for (let row = 0; row < rows; row++)
    for (let c = 0; c < cols; c++) {
      if ((row === 0 || row === rows - 1) && (c === 0 || c === cols - 1) && Math.random() > 0.3) continue
      cells.push([c * w + (row % 2 ? w / 2 : 0) - (cols * w) / 2, row * r * 1.5 - (rows * r * 1.5) / 2, Math.random() * 0.06])
    }
  return (
    <group>
      {cells.map(([x, z, j], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh castShadow>
            <cylinderGeometry args={[r, r, 0.42 + j, 6, 1, true]} />
            <meshPhysicalMaterial color="#E9B949" roughness={0.42} side={THREE.DoubleSide} sheen={0.5} sheenColor="#fff0c0" transmission={0.25} thickness={0.2} />
          </mesh>
          <mesh position={[0, 0.12 + j / 2, 0]}>
            <cylinderGeometry args={[r * 0.95, r * 0.95, 0.08, 6]} />
            <meshPhysicalMaterial color={tint} roughness={0.08} clearcoat={1} transmission={0.55} thickness={0.6} ior={1.49} emissive="#7a4206" emissiveIntensity={0.15} />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[r * 0.98, r * 0.98, 0.1, 6]} />
            <meshPhysicalMaterial color="#D9A23A" roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

// ———————————————————— bee ————————————————————
function useStripes() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 512
    c.height = 64
    const g = c.getContext('2d')!
    const stops = ['#F2B21B', '#1a1206', '#F2B21B', '#1a1206', '#F2B21B', '#1a1206', '#E7A51A']
    stops.forEach((col, i) => {
      g.fillStyle = col
      g.fillRect((i * 512) / stops.length, 0, 512 / stops.length + 1, 64)
    })
    for (let i = 0; i < 3000; i++) {
      g.fillStyle = `rgba(${Math.random() > 0.5 ? '255,230,160' : '0,0,0'},${Math.random() * 0.25})`
      g.fillRect(Math.random() * 512, Math.random() * 64, 1, 2)
    }
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
}

export function Bee({ wingAngle = 0.5 }: { wingAngle?: number }) {
  const stripes = useStripes()
  const wing = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.bezierCurveTo(0.2, 0.15, 0.9, 0.35, 1.05, 0.12)
    s.bezierCurveTo(1.12, -0.05, 0.5, -0.12, 0, 0)
    return new THREE.ShapeGeometry(s, 32)
  }, [])
  const wingMat = <meshPhysicalMaterial color="#ffffff" transmission={0.9} roughness={0.15} thickness={0.01} iridescence={1} iridescenceIOR={1.3} transparent opacity={0.55} side={THREE.DoubleSide} />
  return (
    <group>
      {/* abdomen */}
      <mesh position={[-0.55, -0.05, 0]} rotation={[0, 0, Math.PI / 2 + 0.15]} scale={[0.42, 0.62, 0.42]}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshPhysicalMaterial map={stripes} roughness={0.7} sheen={1} sheenRoughness={0.5} sheenColor="#ffd77a" />
      </mesh>
      {/* stinger */}
      <mesh position={[-1.17, -0.15, 0]} rotation={[0, 0, Math.PI / 2 + 0.2]}>
        <coneGeometry args={[0.05, 0.16, 12]} />
        <meshStandardMaterial color="#120c05" />
      </mesh>
      {/* thorax (fuzzy) */}
      <mesh position={[0.15, 0.02, 0]} scale={[0.34, 0.33, 0.33]}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshPhysicalMaterial color="#9a6a1a" roughness={0.9} sheen={1} sheenRoughness={0.35} sheenColor="#ffcf6a" />
      </mesh>
      {/* head */}
      <mesh position={[0.55, 0.0, 0]} scale={[0.22, 0.24, 0.24]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial color="#1a1209" roughness={0.5} sheen={0.6} sheenColor="#8a6a2a" />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[0.66, 0.07, 0.14 * s]} scale={[0.08, 0.13, 0.07]}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshPhysicalMaterial color="#050302" roughness={0.1} clearcoat={1} />
          </mesh>
          {/* antenna */}
          <mesh position={[0.82, 0.32, 0.08 * s]} rotation={[0.2 * s, 0, -0.5]}>
            <cylinderGeometry args={[0.012, 0.012, 0.42, 8]} />
            <meshStandardMaterial color="#120c05" />
          </mesh>
          {/* legs */}
          {[0, 1, 2].map((l) => (
            <mesh key={l} position={[0.3 - l * 0.18, -0.36, 0.14 * s]} rotation={[0.4 * s, 0, 0.3 - l * 0.25]}>
              <cylinderGeometry args={[0.02, 0.012, 0.42, 8]} />
              <meshStandardMaterial color="#1a1209" />
            </mesh>
          ))}
          {/* wings */}
          <mesh geometry={wing} position={[0.15, 0.3, 0.05 * s]} rotation={[(Math.PI / 2 - wingAngle) * -s, 0.35 * -s, 0.45]} scale={1.05}>
            {wingMat}
          </mesh>
          <mesh geometry={wing} position={[0.05, 0.28, 0.05 * s]} rotation={[(Math.PI / 2 - wingAngle - 0.25) * -s, 0.6 * -s, 0.2]} scale={0.72}>
            {wingMat}
          </mesh>
        </group>
      ))}
    </group>
  )
}
