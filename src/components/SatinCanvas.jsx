import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// A slow, silky cloth rendered in WebGL. Lighting comes from the surface normal,
// so folds catch the light like satin. Moves with the pointer and scroll.
export default function SatinCanvas({ colors = ['#FFF1F7', '#F2B5CF', '#C86A93'], intensity = 1, className = '' }) {
  const wrap = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = wrap.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      return undefined; // no WebGL: the CSS background remains
    }
    const small = window.innerWidth < 800;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.75));
    el.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    const seg = small ? [90, 56] : [180, 110];
    const geo = new THREE.PlaneGeometry(11, 7, seg[0], seg[1]);
    const uni = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uA: { value: new THREE.Color(colors[0]) },
      uB: { value: new THREE.Color(colors[1]) },
      uC: { value: new THREE.Color(colors[2]) },
      uK: { value: intensity },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: uni,
      side: THREE.DoubleSide,
      transparent: true,
      vertexShader: `
        uniform float uTime; uniform vec2 uMouse; uniform float uScroll;
        varying vec3 vPos; varying vec2 vUv;
        float h(vec2 p){
          float t = uTime * .18;
          float z = sin(p.x*.55 + t*1.3 + p.y*.35) * .55;
          z += sin(p.x*1.15 - t*1.7 + p.y*.8) * .22;
          z += sin(p.y*.9 + t*1.1 - p.x*.3) * .30;
          z += sin((p.x+p.y)*1.9 + t*2.4) * .06;
          vec2 m = uMouse * vec2(5.0, 3.2);
          z += exp(-dot(p-m, p-m)*.35) * .55;
          return z * (1.0 + uScroll*.6);
        }
        void main(){
          vUv = uv;
          vec3 p = position;
          p.z += h(p.xy);
          vPos = p;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform float uK; uniform float uTime;
        varying vec3 vPos; varying vec2 vUv;
        void main(){
          vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
          if (!gl_FrontFacing) n = -n;
          vec3 L = normalize(vec3(-.5, .65, .9));
          vec3 V = vec3(0.,0.,1.);
          float diff = clamp(dot(n, L), 0., 1.);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(n, H), 0.), 38.) * .9;
          float sheen = pow(1. - max(dot(n, V), 0.), 2.4) * .55;
          vec3 base = mix(uC, uB, smoothstep(.05, .85, diff));
          base = mix(base, uA, smoothstep(.55, 1., diff) * .85);
          vec3 col = base + spec * vec3(1., .95, .98) * uK + sheen * uA * .4;
          float edge = smoothstep(.0, .12, vUv.x) * smoothstep(1., .88, vUv.x) * smoothstep(.0, .1, vUv.y) * smoothstep(1., .9, vUv.y);
          gl_FragColor = vec4(col, edge);
        }`,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -0.12;
    scene.add(mesh);

    const resize = () => {
      const w = el.clientWidth || 1;
      const hgt = el.clientHeight || 1;
      renderer.setSize(w, hgt, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      camera.aspect = w / hgt;
      const need = 7 / (2 * Math.tan((camera.fov * Math.PI) / 360));
      camera.position.z = Math.max(5.2, need * 0.9, (11 / camera.aspect) / (2 * Math.tan((camera.fov * Math.PI) / 360)) * 0.6);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = new THREE.Vector2();
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      target.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 });
    io.observe(el);

    let raf = 0;
    const t0 = performance.now();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = (performance.now() - t0) / 1000;
      uni.uTime.value = reduce ? 4 : t;
      uni.uMouse.value.lerp(target, 0.04);
      const r = el.getBoundingClientRect();
      uni.uScroll.value = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      mesh.rotation.y = uni.uMouse.value.x * 0.12;
      mesh.rotation.x = -0.12 + uni.uMouse.value.y * 0.06;
      renderer.render(scene, camera);
    };
    frame();
    if (reduce) { renderer.render(scene, camera); }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      ro.disconnect(); io.disconnect();
      geo.dispose(); mat.dispose(); renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className={`satin ${className}`} ref={wrap} aria-hidden="true" />;
}
