import { Injectable } from '@angular/core';
import * as THREE from 'three';

@Injectable({
  providedIn: 'root'
})
export class ThreeService {
  scene!: THREE.Scene;
  camera!: THREE.PerspectiveCamera;
  renderer!: THREE.WebGLRenderer;
  techStructure!: THREE.Group;
  innerPrism!: THREE.Mesh;
  animationFrameId: number | null = null;
  targetMouseX = 0;
  targetMouseY = 0;
  mouseX = 0;
  mouseY = 0;
  private resizeObserver?: ResizeObserver;
  private resizeFallback?: () => void;
  private orbitalRings: THREE.Mesh[] = [];
  private reducedMotion = false;

  createScene(container: HTMLElement): boolean {
    try {
      if (!window.WebGLRenderingContext) {
        return false;
      }

      this.reducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.scene = new THREE.Scene();

      const width = Math.max(container.clientWidth || 360, 260);
      const height = Math.max(container.clientHeight || 360, 240);
      this.camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
      this.camera.position.set(0, 0, 6.4);

      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.setClearColor(0x000000, 0);

      container.appendChild(this.renderer.domElement);

      // Soft warm studio lighting tailored for the Ivory/Mocha/Amber palette
      const ambientLight = new THREE.AmbientLight(0xfff9ef, 2.0);
      this.scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
      keyLight.position.set(5, 7, 8);
      this.scene.add(keyLight);

      const amberRimLight = new THREE.PointLight(0xc8792c, 2.4, 24);
      amberRimLight.position.set(-4, -3, 5);
      this.scene.add(amberRimLight);

      const champagneLight = new THREE.PointLight(0xf4d9a0, 1.8, 20);
      champagneLight.position.set(4, 3, -3);
      this.scene.add(champagneLight);

      this.createNetworkPrism();

      if (this.reducedMotion) {
        this.renderer.render(this.scene, this.camera);
      } else {
        this.animate();
        window.addEventListener('mousemove', this.onMouseMove, { passive: true });
      }

      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => this.onWindowResize(container));
        this.resizeObserver.observe(container);
      } else {
        this.resizeFallback = () => this.onWindowResize(container);
        window.addEventListener('resize', this.resizeFallback);
      }

      return true;
    } catch (error) {
      console.warn('Three.js initialization skipped or unsupported in current environment:', error);
      return false;
    }
  }

  private createNetworkPrism(): void {
    this.techStructure = new THREE.Group();

    // 1. Subtle frosted warm-glass geometric core prism
    const prismGeom = new THREE.IcosahedronGeometry(1.12, 0);
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0xfdf6e7,
      emissive: 0xc8792c,
      emissiveIntensity: 0.08,
      roughness: 0.2,
      metalness: 0.05,
      transmission: 0.35,
      transparent: true,
      opacity: 0.82,
      flatShading: true
    });
    this.innerPrism = new THREE.Mesh(prismGeom, prismMat);
    this.techStructure.add(this.innerPrism);

    // Crisp Mocha Brown edge wireframe over the frosted prism
    const prismEdges = new THREE.EdgesGeometry(prismGeom);
    const prismEdgeMat = new THREE.LineBasicMaterial({
      color: 0x5b4632,
      transparent: true,
      opacity: 0.5
    });
    const prismWire = new THREE.LineSegments(prismEdges, prismEdgeMat);
    this.innerPrism.add(prismWire);

    // 2. Outer connected network-node sphere (icosahedron subdivision 1)
    const netGeom = new THREE.IcosahedronGeometry(1.88, 1);
    const netEdges = new THREE.EdgesGeometry(netGeom);
    const netLineMat = new THREE.LineBasicMaterial({
      color: 0xc8792c,
      transparent: true,
      opacity: 0.28
    });
    const networkMesh = new THREE.LineSegments(netEdges, netLineMat);
    this.techStructure.add(networkMesh);

    // Deduplicated vertex nodes on the network sphere
    const posAttr = netGeom.getAttribute('position');
    const seen = new Set<string>();
    const nodeGeom = new THREE.SphereGeometry(0.052, 12, 12);
    const amberNodeMat = new THREE.MeshStandardMaterial({
      color: 0xc8792c,
      emissive: 0xa8611e,
      emissiveIntensity: 0.22,
      roughness: 0.25,
      metalness: 0.35
    });
    const mochaNodeMat = new THREE.MeshStandardMaterial({
      color: 0x5b4632,
      emissive: 0x5b4632,
      emissiveIntensity: 0.14,
      roughness: 0.32,
      metalness: 0.25
    });
    const goldNodeMat = new THREE.MeshStandardMaterial({
      color: 0xe6be72,
      emissive: 0xc8792c,
      emissiveIntensity: 0.12,
      roughness: 0.28,
      metalness: 0.3
    });

    let nodeIndex = 0;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      const key = `${x.toFixed(2)}_${y.toFixed(2)}_${z.toFixed(2)}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const mat = nodeIndex % 3 === 0 ? amberNodeMat : nodeIndex % 3 === 1 ? mochaNodeMat : goldNodeMat;
      const node = new THREE.Mesh(nodeGeom, mat);
      node.position.set(x, y, z);
      this.techStructure.add(node);
      nodeIndex++;
    }

    // 3. Minimal architectural orbital hairlines
    const ringSpecs = [
      { radius: 2.28, tube: 0.008, color: 0xc8792c, opacity: 0.3, rotX: 1.05, rotY: 0.35, speed: 0.0025 },
      { radius: 2.52, tube: 0.006, color: 0x5b4632, opacity: 0.24, rotX: -0.75, rotY: 0.55, speed: -0.002 }
    ];

    this.orbitalRings = [];
    ringSpecs.forEach((spec) => {
      const ringGeom = new THREE.TorusGeometry(spec.radius, spec.tube, 12, 80);
      const ringMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      ring.rotation.x = spec.rotX;
      ring.rotation.y = spec.rotY;
      ring.userData['speed'] = spec.speed;
      this.techStructure.add(ring);
      this.orbitalRings.push(ring);
    });

    this.techStructure.rotation.set(0.25, 0.4, 0);
    this.scene.add(this.techStructure);
  }

  private animate = (): void => {
    this.animationFrameId = requestAnimationFrame(this.animate);

    if (!this.techStructure || !this.renderer || !this.scene || !this.camera) return;

    this.mouseX += (this.targetMouseX - this.mouseX) * 0.045;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.045;

    this.techStructure.rotation.y += 0.0025;

    if (this.innerPrism) {
      this.innerPrism.rotation.y -= 0.0035;
      this.innerPrism.rotation.x += 0.0015;
    }

    this.orbitalRings.forEach((ring) => {
      ring.rotation.z += ring.userData['speed'] || 0.002;
    });

    this.techStructure.rotation.x = 0.25 + this.mouseY * 0.22;
    this.techStructure.rotation.z = -this.mouseX * 0.14;

    this.renderer.render(this.scene, this.camera);
  };

  private onMouseMove = (event: MouseEvent): void => {
    this.targetMouseX = (event.clientX / window.innerWidth) * 2 - 1;
    this.targetMouseY = -(event.clientY / window.innerHeight) * 2 + 1;
  };

  private onWindowResize(container: HTMLElement): void {
    if (!this.camera || !this.renderer) return;

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 220);

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);

    if (this.reducedMotion) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  dispose(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    window.removeEventListener('mousemove', this.onMouseMove);
    if (this.resizeFallback) {
      window.removeEventListener('resize', this.resizeFallback);
      this.resizeFallback = undefined;
    }

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = undefined;
    }

    if (this.renderer) {
      try {
        this.renderer.dispose();
        if (this.renderer.domElement && this.renderer.domElement.parentNode) {
          this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
        }
      } catch (e) {
        console.warn('Error disposing WebGL renderer:', e);
      }
    }
  }
}
