'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ThreeRefsType {
  scene: THREE.Scene | null;
  camera: THREE.PerspectiveCamera | null;
  renderer: THREE.WebGLRenderer | null;
  stars: THREE.Points[];
  nebula: THREE.Mesh | null;
  mountains: THREE.Mesh[];
  animationId: number | null;
  targetCameraX?: number;
  targetCameraY?: number;
  targetCameraZ?: number;
  locations?: number[];
}

export const Component = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const smoothCameraPos = useRef({ x: 0, y: 30, z: 100 });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState(1);
  const [isReady, setIsReady] = useState(false);
  const [heroOpacity, setHeroOpacity] = useState(1);
  const [sectionOpacity, setSectionOpacity] = useState([0, 0]);
  const totalSections = 2;

  const threeRefs = useRef<ThreeRefsType>({
    scene: null,
    camera: null,
    renderer: null,
    stars: [],
    nebula: null,
    mountains: [],
    animationId: null,
  });

  useEffect(() => {
    if (!canvasRef.current) return;
    const refs = threeRefs.current;

    refs.scene = new THREE.Scene();
    refs.scene.fog = new THREE.FogExp2(0x000000, 0.0003);

    refs.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
    refs.camera.position.z = 100;
    refs.camera.position.y = 20;

    // Lower pixel ratio cap for performance
    refs.renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: false, alpha: true, powerPreference: 'high-performance' });
    refs.renderer.setSize(window.innerWidth, window.innerHeight);
    refs.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    refs.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    refs.renderer.toneMappingExposure = 0.6;

    // Reduced star count: 2 layers × 2000 stars (was 3 × 5000)
    for (let i = 0; i < 2; i++) {
      const starCount = 2000;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(starCount * 3);
      const colors = new Float32Array(starCount * 3);
      const sizes = new Float32Array(starCount);

      for (let j = 0; j < starCount; j++) {
        const radius = 200 + Math.random() * 800;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        positions[j * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[j * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[j * 3 + 2] = radius * Math.cos(phi);

        const color = new THREE.Color();
        const c = Math.random();
        if (c < 0.7) color.setHSL(0, 0, 0.7 + Math.random() * 0.3);
        else if (c < 0.9) color.setHSL(0.08, 0.5, 0.8);
        else color.setHSL(0.6, 0.5, 0.8);
        colors[j * 3] = color.r;
        colors[j * 3 + 1] = color.g;
        colors[j * 3 + 2] = color.b;
        sizes[j] = Math.random() * 1.5 + 0.5;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

      const starMaterial = new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 }, depth: { value: i } },
        vertexShader: `
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          uniform float time;
          uniform float depth;
          void main() {
            vColor = color;
            vec3 pos = position;
            float angle = time * 0.04 * (1.0 - depth * 0.3);
            mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
            pos.xy = rot * pos.xy;
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = size * (250.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float opacity = 1.0 - smoothstep(0.2, 0.5, dist);
            gl_FragColor = vec4(vColor, opacity);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const stars = new THREE.Points(geometry, starMaterial);
      refs.scene.add(stars);
      refs.stars.push(stars);
    }

    // Simplified nebula
    const nebulaGeo = new THREE.PlaneGeometry(6000, 3000, 40, 40);
    const nebulaMat = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color(0x1a0d00) },
        color2: { value: new THREE.Color(0x3d1f00) },
      },
      vertexShader: `
        varying vec2 vUv;
        uniform float time;
        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.z += sin(pos.x * 0.008 + time) * 15.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 color1;
        uniform vec3 color2;
        uniform float time;
        varying vec2 vUv;
        void main() {
          float mixFactor = sin(vUv.x * 6.0 + time) * cos(vUv.y * 6.0 + time);
          vec3 color = mix(color1, color2, mixFactor * 0.5 + 0.5);
          float alpha = 0.35 * (1.0 - length(vUv - 0.5) * 2.0);
          gl_FragColor = vec4(color, max(0.0, alpha));
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    refs.nebula = new THREE.Mesh(nebulaGeo, nebulaMat);
    refs.nebula.position.z = -1050;
    refs.scene.add(refs.nebula);

    // Mountains — fewer segments for performance (25 instead of 50)
    const layers = [
      { distance: -50, height: 60, color: 0x1a1a2e, opacity: 1 },
      { distance: -100, height: 80, color: 0x16213e, opacity: 0.8 },
      { distance: -150, height: 100, color: 0x0f3460, opacity: 0.6 },
      { distance: -200, height: 120, color: 0x0a2a40, opacity: 0.4 },
    ];

    layers.forEach((layer) => {
      const points: THREE.Vector2[] = [];
      for (let i = 0; i <= 25; i++) {
        const x = (i / 25 - 0.5) * 1000;
        const y = Math.sin(i * 0.2) * layer.height + Math.sin(i * 0.1) * layer.height * 0.5 - 100;
        points.push(new THREE.Vector2(x, y));
      }
      points.push(new THREE.Vector2(5000, -300));
      points.push(new THREE.Vector2(-5000, -300));

      const shape = new THREE.Shape(points);
      const mGeo = new THREE.ShapeGeometry(shape);
      const mMat = new THREE.MeshBasicMaterial({ color: layer.color, transparent: true, opacity: layer.opacity, side: THREE.DoubleSide });
      const mountain = new THREE.Mesh(mGeo, mMat);
      mountain.position.z = layer.distance;
      mountain.position.y = layer.distance;
      mountain.userData = { baseZ: layer.distance };
      refs.scene!.add(mountain);
      refs.mountains.push(mountain);
    });

    refs.locations = refs.mountains.map(m => m.position.z);

    // Animation loop — direct render, no post-processing
    let frame = 0;
    const animate = () => {
      refs.animationId = requestAnimationFrame(animate);
      frame++;

      const time = Date.now() * 0.001;

      // Update stars every frame
      refs.stars.forEach(sf => {
        if (sf.material instanceof THREE.ShaderMaterial) sf.material.uniforms.time.value = time;
      });

      // Update nebula every 2 frames to save GPU
      if (frame % 2 === 0 && refs.nebula && refs.nebula.material instanceof THREE.ShaderMaterial) {
        refs.nebula.material.uniforms.time.value = time * 0.4;
      }

      // Smooth camera
      if (refs.camera && refs.targetCameraX !== undefined) {
        const f = 0.04;
        smoothCameraPos.current.x += (refs.targetCameraX - smoothCameraPos.current.x) * f;
        smoothCameraPos.current.y += ((refs.targetCameraY ?? 30) - smoothCameraPos.current.y) * f;
        smoothCameraPos.current.z += ((refs.targetCameraZ ?? 100) - smoothCameraPos.current.z) * f;

        refs.camera.position.x = smoothCameraPos.current.x + Math.sin(time * 0.08) * 1.5;
        refs.camera.position.y = smoothCameraPos.current.y + Math.cos(time * 0.12) * 0.8;
        refs.camera.position.z = smoothCameraPos.current.z;
        refs.camera.lookAt(0, 10, -600);
      }

      // Mountains parallax
      refs.mountains.forEach((mountain, i) => {
        const pf = 1 + i * 0.4;
        mountain.position.x = Math.sin(time * 0.08) * 1.5 * pf;
      });

      refs.renderer!.render(refs.scene!, refs.camera!);
    };
    animate();
    setIsReady(true);

    const handleResize = () => {
      if (!refs.camera || !refs.renderer) return;
      refs.camera.aspect = window.innerWidth / window.innerHeight;
      refs.camera.updateProjectionMatrix();
      refs.renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (refs.animationId) cancelAnimationFrame(refs.animationId);
      window.removeEventListener('resize', handleResize);
      refs.stars.forEach(sf => { sf.geometry.dispose(); (sf.material as THREE.Material).dispose(); });
      refs.mountains.forEach(m => { m.geometry.dispose(); (m.material as THREE.Material).dispose(); });
      if (refs.nebula) { refs.nebula.geometry.dispose(); (refs.nebula.material as THREE.Material).dispose(); }
      refs.renderer?.dispose();
    };
  }, []);

  // GSAP entry animations
  useEffect(() => {
    if (!isReady) return;
    gsap.set([menuRef.current, titleRef.current, subtitleRef.current, scrollProgressRef.current], { visibility: 'visible' });

    const tl = gsap.timeline();
    if (menuRef.current) tl.from(menuRef.current, { x: -80, opacity: 0, duration: 0.9, ease: 'power3.out' });
    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll('.title-char');
      tl.from(chars, { y: 160, opacity: 0, duration: 1.2, stagger: 0.06, ease: 'power4.out' }, '-=0.4');
    }
    if (subtitleRef.current) {
      const lines = subtitleRef.current.querySelectorAll('.subtitle-line');
      tl.from(lines, { y: 40, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out' }, '-=0.6');
    }
    if (scrollProgressRef.current) tl.from(scrollProgressRef.current, { opacity: 0, y: 30, duration: 0.8, ease: 'power2.out' }, '-=0.4');

    return () => { tl.kill(); };
  }, [isReady]);

  // Scroll handling
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = document.documentElement.scrollHeight - vh;
      const progress = Math.min(scrollY / maxScroll, 1);
      setScrollProgress(progress);
      const newSection = Math.floor(progress * totalSections);
      setCurrentSection(newSection);

      // Fade out main VSSL content quickly on scroll
      setHeroOpacity(Math.max(0, 1 - scrollY / (vh * 0.75)));

      // Fade each scroll section in/out
      const sec1Center = vh;
      const sec2Center = vh * 2;
      const fadeDist = vh * 0.35;
      const calcOpacity = (center: number) => {
        const dist = Math.abs(scrollY - center);
        return Math.max(0, Math.min(1, 1 - (dist - fadeDist) / (vh * 0.3)));
      };
      setSectionOpacity([calcOpacity(sec1Center), calcOpacity(sec2Center)]);

      const refs = threeRefs.current;
      const totalProgress = progress * totalSections;
      const sectionProgress = totalProgress % 1;

      const cameraPositions = [
        { x: 0, y: 30, z: 300 },
        { x: 0, y: 40, z: -50 },
        { x: 0, y: 50, z: -700 },
      ];

      const cur = cameraPositions[newSection] ?? cameraPositions[0];
      const next = cameraPositions[newSection + 1] ?? cur;
      refs.targetCameraX = cur.x + (next.x - cur.x) * sectionProgress;
      refs.targetCameraY = cur.y + (next.y - cur.y) * sectionProgress;
      refs.targetCameraZ = cur.z + (next.z - cur.z) * sectionProgress;

      refs.mountains.forEach((mountain, i) => {
        if (progress > 0.7) mountain.position.z = 600000;
        else mountain.position.z = (refs.locations ?? [])[i] ?? mountain.userData.baseZ;
        if (refs.nebula) refs.nebula.position.z = mountain.userData.baseZ + scrollY * (1 + i * 0.9) * 0.3 - 100;
      });
      if (refs.nebula && refs.mountains[3]) refs.nebula.position.z = refs.mountains[3].position.z;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [totalSections]);

  const sectionData = [
    { title: 'COLLECTION', line1: 'Precision engineered drinkware,', line2: 'crafted for those who demand more.' },
    { title: 'YOURS', line1: 'In the space between craft and art,', line2: 'we found VSSL.' },
  ];

  return (
    <div ref={containerRef} className="hero-container cosmos-style">
      <canvas ref={canvasRef} className="hero-canvas" />

      <div ref={menuRef} className="side-menu" style={{ visibility: 'hidden' }}>
        <div className="menu-icon"><span /><span /><span /></div>
        <div className="vertical-text">VSSL</div>
      </div>

      <div
        className="hero-content cosmos-content"
        style={{ opacity: heroOpacity, transition: 'opacity 0.08s linear', willChange: 'opacity' }}
      >
        <h1 ref={titleRef} className="hero-title" style={{ visibility: 'hidden' }}>
          {'VSSL'.split('').map((char, i) => (
            <span key={i} className="title-char">{char}</span>
          ))}
        </h1>
        <div ref={subtitleRef} className="hero-subtitle cosmos-subtitle" style={{ visibility: 'hidden' }}>
          <p className="subtitle-line">Engineered for the Extraordinary</p>
          <p className="subtitle-line">Premium Drinkware · Perfected</p>
        </div>
      </div>

      <div ref={scrollProgressRef} className="scroll-progress" style={{ visibility: 'hidden' }}>
        <div className="scroll-text">SCROLL</div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${scrollProgress * 100}%` }} />
        </div>
        <div className="section-counter">
          {String(currentSection).padStart(2, '0')} / {String(totalSections).padStart(2, '0')}
        </div>
      </div>

      <div className="scroll-sections">
        {sectionData.map((s, i) => (
          <section
            key={i}
            className="content-section"
            style={{ opacity: sectionOpacity[i], transition: 'opacity 0.15s linear', willChange: 'opacity' }}
          >
            <h1 className="scroll-title">
              {s.title.split('').map((char, j) => (
                <span key={j} className="title-char">{char}</span>
              ))}
            </h1>
            <div className="hero-subtitle cosmos-subtitle">
              <p className="subtitle-line">{s.line1}</p>
              <p className="subtitle-line">{s.line2}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
