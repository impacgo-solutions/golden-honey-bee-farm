/**
 * Dev-only photo studio. Open /__studio?scene=product&slug=… to see a render;
 * scripts/render-shots.mjs screenshots each scene to a transparent WebP in src/assets/shots.
 */
import { Suspense, useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { bySlug, pfundHex } from '@/content/products'
import { formatGrams } from '@/lib/format'
import { Bee, Dipper, HexJar, Honeycomb, RoundJar, Stream } from './models'

const params = new URLSearchParams(window.location.search)
const scene = params.get('scene') ?? 'product'
const slug = params.get('slug') ?? 'pure-natural-honey'
document.documentElement.style.background = 'transparent'
document.body.style.background = 'transparent'

function Ready() {
  const invalidate = useThree((st) => st.invalidate)
  useEffect(() => {
    // render a handful of frames on demand (transmission needs a few passes), then signal ready
    let n = 0
    const id = window.setInterval(() => {
      invalidate()
      if (++n >= 6) {
        window.clearInterval(id)
        window.setTimeout(() => ((window as unknown as { __ready: boolean }).__ready = true), 1500)
      }
    }, 700)
    return () => window.clearInterval(id)
  }, [invalidate])
  return null
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#fff3dc" />
      <directionalLight position={[-5, 3, -4]} intensity={1.2} color="#ffd27a" />
      <Environment resolution={512}>
        <Lightformer form="rect" intensity={4} color="#fff7e6" position={[-4, 3, 4]} scale={[3, 7, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.5} color="#fff2d6" position={[4.5, 2, 3]} scale={[2, 6, 1]} target={[0, 0, 0]} />
        {/* warm backlight makes the honey glow */}
        <Lightformer form="rect" intensity={6} color="#FFC94D" position={[0, 0.5, -5]} scale={[8, 6, 1]} />
        <Lightformer form="circle" intensity={3} color="#ffffff" position={[0, 6, 0]} scale={3} />
        <Lightformer form="ring" intensity={1.2} color="#E0A21B" position={[0, -3, 3]} scale={4} />
      </Environment>
    </>
  )
}

function ProductScene() {
  const p = bySlug(slug)!
  const tint = pfundHex(p)
  const sub = `${p.floralSource.split(' + ')[0]} · ${formatGrams(p.sizes[0].grams)}`
  if (p.kind === 'gift') {
    const trio = slug === 'golden-trio-gift-box' ? ['raw-wild-forest-honey', 'pure-natural-honey', 'multiflora-honey'] : slug === 'discovery-six-box' ? ['acacia-honey', 'coffee-blossom-honey', 'jamun-honey'] : ['raw-wild-forest-honey', 'saffron-honey', 'litchi-honey']
    return (
      <group position={[0, -0.25, 0]}>
        {trio.map((s, i) => {
          const q = bySlug(s)!
          return (
            <group key={s} position={[(i - 1) * 1.55, i === 1 ? 0 : -0.12, i === 1 ? 0.3 : -0.2]} scale={i === 1 ? 0.78 : 0.68}>
              <RoundJar tint={pfundHex(q)} name={q.name.replace(' Honey', '')} sub="250 g" />
            </group>
          )
        })}
      </group>
    )
  }
  if (p.kind === 'infusion') return <group position={[0, -0.1, 0]}><HexJar tint={tint} name={p.name} sub={sub} /></group>
  return <RoundJar tint={tint} name={p.name.replace(' (Manuka-style)', '')} sub={sub} />
}

function HeroScene() {
  return (
    <group position={[-0.85, -0.15, 0]}>
      <HexJar tint="#E4A52A" name="Pure Natural Honey" sub="Raw farm honey · 500 g" />
      <group position={[1.75, -1.3, 1.25]} scale={0.62} rotation={[0.08, -0.5, 0]}>
        <Honeycomb cols={5} rows={4} />
      </group>
      {/* dipper resting on the comb, handle reaching back to the right */}
      <group position={[2.35, -0.88, 1.15]} rotation={[0.25, -0.35, -1.32]}>
        <Dipper />
      </group>
      <Stream from={[1.66, -1.02, 1.32]} to={[1.68, -1.2, 1.36]} radius={0.028} />
    </group>
  )
}

function PourScene() {
  return (
    <group position={[0, -0.55, 0]}>
      <RoundJar tint="#E4A52A" name="Pure Natural Honey" sub="Raw · 500 g" lid={false} level={0.72} />
      <group position={[0.05, 2.25, 0.05]} rotation={[0, 0, 0.28]}>
        <Dipper />
      </group>
      <Stream from={[0.24, 1.6, 0.05]} to={[0.12, 0.3, 0.05]} radius={0.04} />
      <group position={[-1.45, -0.98, 0.9]} scale={0.55} rotation={[0.15, 0.6, 0]}>
        <Honeycomb cols={4} rows={4} />
      </group>
    </group>
  )
}

const CAMS: Record<string, { pos: [number, number, number]; fov: number }> = {
  product: { pos: [0, 0.8, 10.2], fov: 24 },
  hero: { pos: [0.4, 1.5, 11.2], fov: 26 },
  pour: { pos: [0, 1.6, 9.8], fov: 28 },
  bee: { pos: [0, 0.6, 4.2], fov: 30 },
  comb: { pos: [0, 3, 4.6], fov: 30 },
}

export default function Studio() {
  const cam = CAMS[scene] ?? CAMS.product
  const isGift = scene === 'product' && bySlug(slug)?.kind === 'gift'
  return (
    <div style={{ position: 'fixed', inset: 0, background: params.has('bg') ? '#FBF8F1' : 'transparent' }}>
      <Canvas frameloop="demand" dpr={Number(params.get('dpr') ?? 2)} camera={{ position: isGift ? [0, 1.4, 12.5] : cam.pos, fov: cam.fov }} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} shadows>
        <Suspense fallback={null}>
          <Lights />
          {scene === 'product' && <ProductScene />}
          {scene === 'hero' && <HeroScene />}
          {scene === 'pour' && <PourScene />}
          {scene === 'bee' && (
            <group rotation={[0.2, Number(params.get('turn') ?? -0.5), 0.1]}>
              <Bee wingAngle={Number(params.get('wing') ?? 0.5)} />
            </group>
          )}
          {scene === 'comb' && <Honeycomb cols={6} rows={5} />}
          {scene !== 'bee' && <ContactShadows position={[0, scene === 'pour' ? -1.76 : scene === 'hero' ? -1.43 : -1.22, 0]} opacity={0.5} scale={9} blur={2.8} far={3} color="#5a3a10" />}
          <Ready />
        </Suspense>
      </Canvas>
    </div>
  )
}
