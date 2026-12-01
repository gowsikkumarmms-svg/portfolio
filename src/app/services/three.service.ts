import { Injectable } from '@angular/core';
import * as THREE from 'three';

@Injectable({
  providedIn: 'root'
})
export class ThreeService {
  scene!: THREE.Scene;
  camera!: THREE.PerspectiveCamera;
  renderer!: THREE.WebGLRenderer;
  databaseCore!: THREE.Group;
  animationFrameId: number | null = null;
  targetMouseX = 0;
  targetMouseY = 0;
  mouseX = 0;
  mouseY = 0;
  private resizeObserver?: ResizeObserver;
  private rings: THREE.Mesh[] = [];

  createScene(container: HTMLElement): boolean {
    try {
      if (!window.WebGLRenderingContext) {
        return false;
      }

      // Scene setup - transparent to blend with rich dark background
      this.scene = new THREE.Scene();

      // Camera setup
      const width = Math.max(container.clientWidth || 400, 300);
      const height = Math.max(container.clientHeight || 500, 300);
      this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
      this.camera.position.set(0, 0, 7.5);

      // Renderer setup
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.setClearColor(0x000000, 0); // Transparent canvas

      container.appendChild(this.renderer.domElement);

      // Lighting - Clean studio lighting for light editorial theme
      const ambientLight = new THREE.AmbientLight(0xffffff, 2.2);
      this.scene.add(ambientLight);

      const indigoLight = new THREE.PointLight(0x4f46e5, 3.0, 30);
      indigoLight.position.set(6, 6, 8);
      this.scene.add(indigoLight);

      const cobaltLight = new THREE.PointLight(0x3b82f6, 2.2, 30);
      cobaltLight.position.set(-6, -5, 6);
      this.scene.add(cobaltLight);

      const topLight = new THREE.DirectionalLight(0xffffff, 1.4);
      topLight.position.set(0, 10, 5);
      this.scene.add(topLight);

      // Create high-tech database core visualization
      this.createDatabaseCore();

      // Animation loop
      this.animate();

      // Use ResizeObserver for accurate sizing
      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => this.onWindowResize(container));
        this.resizeObserver.observe(container);
      } else {
        window.addEventListener('resize', () => this.onWindowResize(container));
      }

      // Smooth mouse movement for parallax
      window.addEventListener('mousemove', this.onMouseMove);

      return true;
    } catch (error) {
      console.warn('Three.js initialization skipped or unsupported in current environment:', error);
      return false;
    }
  }

  private createDatabaseCore(): void {
    this.databaseCore = new THREE.Group();

    // 1. Stacked Database Platters (Cybernetic Cylindrical Storage)
    const diskCount = 4;
    const diskRadius = 1.15;
    const diskHeight = 0.28;
    const diskSpacing = 0.48;

    for (let i = 0; i < diskCount; i++) {
      const yPos = (i - (diskCount - 1) / 2) * diskSpacing;

      // Outer platter ring - clean ceramic/slate finish
      const cylinderGeometry = new THREE.CylinderGeometry(diskRadius, diskRadius, diskHeight, 36);
      const cylinderMaterial = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xf8fafc : 0xe2e8f0,
        metalness: 0.35,
        roughness: 0.25,
        emissive: 0xeef2ff,
        emissiveIntensity: 0.2
      });
      const platter = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
      platter.position.y = yPos;
      this.databaseCore.add(platter);

      // Crisp indigo edge line around each platter
      const edgeGeometry = new THREE.TorusGeometry(diskRadius + 0.02, 0.02, 16, 48);
      const edgeMaterial = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x4f46e5 : 0x6366f1,
        transparent: true,
        opacity: 0.8
      });
      const edgeRing = new THREE.Mesh(edgeGeometry, edgeMaterial);
      edgeRing.rotation.x = Math.PI / 2;
      edgeRing.position.y = yPos;
      this.databaseCore.add(edgeRing);
    }

    // 2. Central Energy Core Pillar
    const coreGeometry = new THREE.CylinderGeometry(0.35, 0.35, 2.3, 24);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      emissive: 0x4338ca,
      emissiveIntensity: 0.35,
      roughness: 0.2,
      metalness: 0.5,
      transparent: true,
      opacity: 0.9
    });
    const corePillar = new THREE.Mesh(coreGeometry, coreMaterial);
    this.databaseCore.add(corePillar);

    // 3. Orbital Architectural Rings
    const ringData = [
      { radius: 2.1, tube: 0.016, color: 0x4f46e5, rotX: 0.4, rotY: 0.6, speed: 0.006 },
      { radius: 2.5, tube: 0.014, color: 0x6366f1, rotX: -0.5, rotY: -0.4, speed: -0.005 },
      { radius: 2.9, tube: 0.012, color: 0x94a3b8, rotX: 1.1, rotY: 0.2, speed: 0.004 }
    ];

    this.rings = [];
    ringData.forEach((r) => {
      const ringGeom = new THREE.TorusGeometry(r.radius, r.tube, 16, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: r.color,
        transparent: true,
        opacity: 0.5
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      ring.rotation.x = r.rotX;
      ring.rotation.y = r.rotY;
      ring.userData['speed'] = r.speed;
      this.databaseCore.add(ring);
      this.rings.push(ring);
    });

    // 4. Orbiting Data Node Polyhedra
    const nodeCount = 8;
    const nodeGeometry = new THREE.OctahedronGeometry(0.18, 0);

    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const isSecondary = i % 2 === 1;
      const nodeMaterial = new THREE.MeshStandardMaterial({
        color: isSecondary ? 0x2563eb : 0x4f46e5,
        emissive: isSecondary ? 0x1d4ed8 : 0x4338ca,
        emissiveIntensity: 0.25,
        metalness: 0.45,
        roughness: 0.25
      });

      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      const distance = 2.4 + (i % 3) * 0.4;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle * 2) * 0.9;
      const z = Math.sin(angle) * distance;

      node.position.set(x, y, z);
      node.userData['angle'] = angle;
      node.userData['distance'] = distance;
      node.userData['speed'] = 0.008 + (i % 3) * 0.002;
      node.userData['yMultiplier'] = 0.8 + (i % 2) * 0.4;
      this.databaseCore.add(node);
    }

    // 5. Subtle Constellation Particles
    const particleCount = 65;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const indigoColor = new THREE.Color(0x4f46e5);
    const slateColor = new THREE.Color(0x94a3b8);

    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      particlePositions[idx] = (Math.random() - 0.5) * 8.5;
      particlePositions[idx + 1] = (Math.random() - 0.5) * 7.0;
      particlePositions[idx + 2] = (Math.random() - 0.5) * 6.0;

      const chosen = Math.random() > 0.45 ? indigoColor : slateColor;
      particleColors[idx] = chosen.r;
      particleColors[idx + 1] = chosen.g;
      particleColors[idx + 2] = chosen.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.06,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.55
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    this.databaseCore.add(particles);

    this.scene.add(this.databaseCore);
  }

  private animate = (): void => {
    this.animationFrameId = requestAnimationFrame(this.animate);

    if (!this.databaseCore || !this.renderer || !this.scene || !this.camera) return;

    // Smooth mouse damping (inertia)
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

    // Gentle continuous base rotation
    this.databaseCore.rotation.y += 0.0035;

    // Animate orbital holographic rings
    this.rings.forEach((ring) => {
      ring.rotation.z += ring.userData['speed'] || 0.003;
    });

    // Animate orbiting data nodes
    this.databaseCore.children.forEach((child) => {
      if (child instanceof THREE.Mesh && child.userData['angle'] !== undefined) {
        child.userData['angle'] += child.userData['speed'];
        const a = child.userData['angle'];
        const d = child.userData['distance'];
        child.position.x = Math.cos(a) * d;
        child.position.z = Math.sin(a) * d;
        child.position.y = Math.sin(a * 2) * child.userData['yMultiplier'];
        child.rotation.x += 0.015;
        child.rotation.y += 0.02;
      }
    });

    // Parallax response from mouse
    this.databaseCore.rotation.x = this.mouseY * 0.35 + 0.15;
    this.databaseCore.rotation.z = -this.mouseX * 0.15;

    this.renderer.render(this.scene, this.camera);
  };

  private onMouseMove = (event: MouseEvent): void => {
    this.targetMouseX = (event.clientX / window.innerWidth) * 2 - 1;
    this.targetMouseY = -(event.clientY / window.innerHeight) * 2 + 1;
  };

  private onWindowResize(container: HTMLElement): void {
    if (!this.camera || !this.renderer) return;

    const width = Math.max(container.clientWidth, 280);
    const height = Math.max(container.clientHeight, 300);

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  dispose(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    window.removeEventListener('mousemove', this.onMouseMove);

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
