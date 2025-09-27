import React, { useRef, useEffect } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

export default function Hero() {
  const canvasRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const W = window.innerWidth
    const H = 360 // Fixed height for the hero section

    // 1. Scene Setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 1000)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(window.devicePixelRatio)

    // 2. Starfield (The Background Effect)
    const starGeometry = new THREE.BufferGeometry()
    const starMaterial = new THREE.PointsMaterial({
      color: 0xeeeeee,
      size: 0.1,
      sizeAttenuation: true
    })

    const starVertices = []
    for (let i = 0; i < 500; i++) {
      const x = (Math.random() - 0.5) * 100
      const y = (Math.random() - 0.5) * 100
      const z = (Math.random() - 0.5) * 100
      starVertices.push(x, y, z)
    }

    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3))
    const starfield = new THREE.Points(starGeometry, starMaterial)
    scene.add(starfield)
    
    // 3. Central Glow/Orb (The Focus)
    const orbGeometry = new THREE.SphereGeometry(1, 32, 32)
    const orbMaterial = new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.5, wireframe: true })
    const orb = new THREE.Mesh(orbGeometry, orbMaterial)
    scene.add(orb)

    // 4. Animation Loop
    let mouseX = 0, mouseY = 0
    let targetX = 0, targetY = 0
    const windowHalfX = W / 2
    const windowHalfY = H / 2

    function onMouseMove(event) {
      mouseX = (event.clientX - windowHalfX) * 0.005
      mouseY = (event.clientY - windowHalfY) * 0.005
    }

    function animate() {
      requestAnimationFrame(animate)

      // Mouse following/Parallax effect
      targetX += (mouseX - targetX) * 0.1
      targetY += (mouseY - targetY) * 0.1

      camera.position.x += (targetX - camera.position.x) * 0.01
      camera.position.y += (-targetY - camera.position.y) * 0.01

      // Gentle rotation
      starfield.rotation.y += 0.0005
      orb.rotation.x += 0.001
      orb.rotation.y += 0.001
      
      // Animate the orb's opacity/scale slightly
      const time = Date.now() * 0.0001
      orb.scale.setScalar(1 + Math.sin(time * 5) * 0.1)

      renderer.render(scene, camera)
    }

    // 5. GSAP Text Animation
    gsap.fromTo(textRef.current.children, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, stagger: 0.2, duration: 1.5, ease: "power3.out" }
    )

    // 6. Responsive Resize
    function handleResize() {
      const newW = window.innerWidth
      const newH = 360
      camera.aspect = newW / newH
      camera.updateProjectionMatrix()
      renderer.setSize(newW, newH)
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', onMouseMove)
    animate()

    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', onMouseMove)
      // Dispose of Three.js objects to prevent memory leaks
      renderer.dispose()
      starGeometry.dispose()
      orbGeometry.dispose()
      starMaterial.dispose()
      orbMaterial.dispose()
    }
  }, []) // Empty dependency array means this runs once on mount

  return (
    <header className="relative h-[360px] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 z-0"></canvas>
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
        <div ref={textRef} className="p-4">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-2 opacity-0">
            MAHESH SITE
          </h1>
          <p className="text-xl md:text-3xl font-light text-accent opacity-0">
            A Dev Portfolio and Quiz Engine
          </p>
        </div>
      </div>
    </header>
  )
}