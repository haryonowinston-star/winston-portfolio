'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';

interface TurbulentFlowProps {
  children?: React.ReactNode;
}

export const Component = ({ children }: TurbulentFlowProps) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Render at half resolution for performance, then CSS upscale
    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    });
    const w = Math.floor(window.innerWidth * 0.6);
    const h = Math.floor(window.innerHeight * 0.6);
    renderer.setSize(w, h);
    renderer.setPixelRatio(1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mountRef.current.appendChild(renderer.domElement);

    // Simplified shader — 4 octave FBM, no curl noise
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float u_time;
      uniform float u_noise_scale;
      uniform float u_distortion;
      uniform float u_turbulence;
      varying vec2 vUv;

      vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
      vec4 mod289(vec4 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
      vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
      vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314*r; }

      float snoise(vec3 v) {
        const vec2 C = vec2(1.0/6.0, 1.0/3.0);
        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);
        vec3 g  = step(x0.yzx, x0.xyz);
        vec3 l  = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);
        vec3 x1 = x0 - i1 + C.xxx;
        vec3 x2 = x0 - i2 + C.yyy;
        vec3 x3 = x0 - D.yyy;
        i = mod289(i);
        vec4 p = permute(permute(permute(
          i.z + vec4(0.0,i1.z,i2.z,1.0))
          + i.y + vec4(0.0,i1.y,i2.y,1.0))
          + i.x + vec4(0.0,i1.x,i2.x,1.0));
        float n_ = 0.142857142857;
        vec3 ns = n_ * D.wyz - D.xzx;
        vec4 j = p - 49.0*floor(p*ns.z*ns.z);
        vec4 x_ = floor(j*ns.z);
        vec4 y_ = floor(j - 7.0*x_);
        vec4 x = x_*ns.x + ns.yyyy;
        vec4 y = y_*ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);
        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);
        vec4 s0 = floor(b0)*2.0+1.0;
        vec4 s1 = floor(b1)*2.0+1.0;
        vec4 sh = -step(h, vec4(0.0));
        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
        vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y);
        vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
        p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
        vec4 m = max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
        m = m*m;
        return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
      }

      // Lighter FBM — 4 octaves instead of 6
      float fbm(vec3 p) {
        float v = 0.0; float a = 0.5; float f = 0.6;
        for(int i=0;i<4;i++) { v += a*snoise(p*f); a*=0.5; f*=2.0; }
        return v;
      }

      // Lighter turbulence — 3 iterations instead of 4
      float turbulence(vec3 p) {
        float t = 0.0; float a = 1.0; float f = 0.4;
        for(int i=0;i<3;i++) { t += abs(snoise(p*f))*a; a*=0.5; f*=2.0; }
        return t;
      }

      void main() {
        vec2 uv = vUv;
        float time = u_time * 0.4;
        vec3 pos = vec3(uv * u_noise_scale, time * 0.08);

        float turb1 = turbulence(pos) * u_turbulence;
        float turb2 = fbm(pos * 1.4 + vec3(50.0, 30.0, time * 0.2)) * u_turbulence * 0.4;

        vec2 distortion = vec2(turb1 + turb2, turb2) * u_distortion;
        vec2 duv = uv + distortion;

        vec2 c1 = vec2(0.5 + sin(time*0.4)*0.3 + turb1*0.15, 0.75 + cos(time*0.3)*0.2);
        vec2 c2 = vec2(0.75 + sin(time*0.35)*0.25 + turb2*0.5, 0.6 + cos(time*0.45)*0.25);
        vec2 c3 = vec2(0.2 + sin(time*0.25)*0.3, 0.8 + cos(time*0.5)*0.2 + turb1*0.1);

        float g1 = 1.0 - smoothstep(0.0, 0.55 - turb1*0.15, length(duv - c1));
        float g2 = 1.0 - smoothstep(0.0, 0.5  - turb2*0.1,  length(duv - c2));
        float g3 = 1.0 - smoothstep(0.0, 0.45 - turb1*0.1,  length(duv - c3));

        vec3 col1 = vec3(0.85, 0.58, 0.04);
        vec3 col2 = vec3(0.06, 0.04, 0.12);
        vec3 col3 = vec3(0.42, 0.22, 0.04);

        vec3 finalColor = vec3(0.04, 0.03, 0.01);
        finalColor += col1 * g1 * (0.9 + turb1 * 0.2);
        finalColor += col2 * g2 * (0.8 + turb2 * 0.3);
        finalColor += col3 * g3 * (0.7 + turb1 * 0.15);
        finalColor += vec3(0.9, 0.72, 0.18) * g1 * g2 * 0.6;

        finalColor = pow(max(finalColor, vec3(0.0)), vec3(0.88));
        finalColor *= 1.25;

        float vignette = smoothstep(0.0, 1.0, 1.0 - length(uv - 0.5) * 1.6);
        finalColor *= vignette;

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        u_time: { value: 0 },
        u_noise_scale: { value: 3.5 },
        u_distortion: { value: 0.12 },
        u_turbulence: { value: 0.75 },
      },
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geometry, material));

    // GSAP animates uniforms more efficiently than per-frame JS
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(material.uniforms.u_turbulence, { value: 1.1, duration: 7, ease: 'sine.inOut' })
      .to(material.uniforms.u_noise_scale, { value: 5.0, duration: 9, ease: 'power2.inOut' }, 0)
      .to(material.uniforms.u_distortion, { value: 0.22, duration: 8, ease: 'power1.inOut' }, 1)
      .to(material.uniforms.u_turbulence, { value: 0.45, duration: 10, ease: 'sine.inOut' })
      .to(material.uniforms.u_noise_scale, { value: 2.5, duration: 11, ease: 'power2.inOut' }, '-=5')
      .to(material.uniforms.u_distortion, { value: 0.07, duration: 9, ease: 'power1.inOut' }, '-=7');

    // Pause rendering when not visible — big perf win
    let isVisible = true;
    let animId: number;
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { threshold: 0.01 }
    );
    if (mountRef.current) observer.observe(mountRef.current);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      // Render at 30fps equivalent by skipping every other frame
      frame++;
      if (frame % 2 !== 0) return;

      timeRef.current += 0.012;
      material.uniforms.u_time.value = timeRef.current;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const nw = Math.floor(window.innerWidth * 0.6);
      const nh = Math.floor(window.innerHeight * 0.6);
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      tl.kill();
      if (mountRef.current && renderer.domElement) mountRef.current.removeChild(renderer.domElement);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div
        ref={mountRef}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}
      />
      <div
        style={{
          position: 'relative', zIndex: 2, width: '100%', height: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none',
        }}
      >
        <div style={{ pointerEvents: 'auto' }}>{children}</div>
      </div>
    </div>
  );
};
