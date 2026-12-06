import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// 4 orbiting spheres = 4 services (web, video, design, marketing)
const ORBITS = [
  { r: 2.3, color: 0x8f74ff, speed: 0.6, tiltX: 0.4, tiltZ: 0.2 },
  { r: 2.9, color: 0xff5d8f, speed: -0.45, tiltX: -0.6, tiltZ: 0.5 },
  { r: 3.5, color: 0x38d6c4, speed: 0.35, tiltX: 1.0, tiltZ: -0.3 },
  { r: 4.1, color: 0xffb84d, speed: -0.28, tiltX: -0.2, tiltZ: -0.7 }
]

export default function Hero3D() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const scene = new THREE.Scene()
    const cam = new THREE.PerspectiveCamera(55, el.clientWidth / el.clientHeight, 0.1, 100)
    cam.position.z = 8.5
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(el.clientWidth, el.clientHeight)
    el.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.4, 1),
      new THREE.MeshBasicMaterial({ color: 0x8f74ff, wireframe: true, transparent: true, opacity: 0.7 })
    )
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xff5d8f, transparent: true, opacity: 0.35 })
    )
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(1.9, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x8f74ff, transparent: true, opacity: 0.07, side: THREE.BackSide })
    )
    group.add(core, glow, halo)

    const spinners = ORBITS.map((o) => {
      const tilt = new THREE.Group()
      tilt.rotation.set(o.tiltX, 0, o.tiltZ)
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(o.r, 0.006, 6, 160),
        new THREE.MeshBasicMaterial({ color: o.color, transparent: true, opacity: 0.35 })
      )
      ring.rotation.x = Math.PI / 2
      const spin = new THREE.Group()
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 20), new THREE.MeshBasicMaterial({ color: o.color }))
      const aura = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 20), new THREE.MeshBasicMaterial({ color: o.color, transparent: true, opacity: 0.2 }))
      ball.position.x = aura.position.x = o.r
      spin.add(ball, aura)
      tilt.add(ring, spin)
      group.add(tilt)
      return { spin, speed: o.speed, offset: Math.random() * 6 }
    })

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(1600 * 3).map(() => (Math.random() - 0.5) * 26), 3))
    const dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xcfc6ff, size: 0.03, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }))
    scene.add(dust)

    const mouse = { x: 0, y: 0 }
    const onMove = (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5 }
    const onResize = () => {
      cam.aspect = el.clientWidth / el.clientHeight
      cam.updateProjectionMatrix()
      renderer.setSize(el.clientWidth, el.clientHeight)
    }
    addEventListener('mousemove', onMove)
    addEventListener('resize', onResize)

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const clock = new THREE.Clock()
    let raf
    const loop = () => {
      const t = still ? 0 : clock.getElapsedTime()
      const wide = innerWidth > 900
      group.position.x += ((wide ? 3 : 0) - group.position.x) * 0.06
      group.scale.setScalar(wide ? 1 : 0.7)
      // mouse parallax: poora system mouse ki taraf jhukta hai
      group.rotation.y += (mouse.x * 0.9 - group.rotation.y) * 0.05
      group.rotation.x += (mouse.y * 0.7 - group.rotation.x) * 0.05
      core.rotation.x = t * 0.25
      core.rotation.y = t * 0.4
      glow.scale.setScalar(1 + Math.sin(t * 2) * 0.06)
      spinners.forEach((s) => (s.spin.rotation.y = s.offset + t * s.speed))
      dust.rotation.y = t * 0.02 + scrollY * 0.0004
      group.position.y = -scrollY * 0.002
      renderer.render(scene, cam)
      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('mousemove', onMove)
      removeEventListener('resize', onResize)
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
      renderer.dispose()
      el.removeChild(renderer.domElement)
    }
  }, [])
  return <div className="hero3d" ref={ref} aria-hidden="true" />
}
