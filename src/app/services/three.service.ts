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
  mouseX = 0;
  mouseY = 0;

  createScene(container: HTMLElement): boolean {
    try {
      // Scene setup
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x0B0D10);

      // Camera setup
      const width = container.clientWidth;
      const height = container.clientHeight;
      this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
      this.camera.position.z = 5;

      // Renderer setup
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.appendChild(this.renderer.domElement);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      this.scene.add(ambientLight);

      const pointLight1 = new THREE.PointLight(0x18D6C0, 1);
      pointLight1.position.set(10, 10, 10);
      this.scene.add(pointLight1);

      const pointLight2 = new THREE.PointLight(0x8FD8FF, 0.8);
      pointLight2.position.set(-10, -10, 10);
      this.scene.add(pointLight2);

      // Create database core visualization
      this.createDatabaseCore();

      // Animation loop
      this.animate();

      // Handle window resize
      window.addEventListener('resize', () => this.onWindowResize(container));

      // Handle mouse movement for parallax
      window.addEventListener('mousemove', (e) => this.onMouseMove(e));

      return true;
    } catch (error) {
      console.error('Error creating Three.js scene:', error);
      return false;
    }
  }

  private createDatabaseCore(): void {
    this.databaseCore = new THREE.Group();

    // Central cylinder (database core)
    const cylinderGeometry = new THREE.CylinderGeometry(1, 1, 2, 32);
    const cylinderMaterial = new THREE.MeshStandardMaterial({
      color: 0x18D6C0,
      metalness: 0.7,
      roughness: 0.2,
      emissive: 0x18D6C0,
      emissiveIntensity: 0.2
    });
    const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
    this.databaseCore.add(cylinder);

    // Data nodes orbiting the core
    const nodeCount = 8;
    const nodeGeometry = new THREE.IcosahedronGeometry(0.2, 4);
    const nodeMaterial = new THREE.MeshStandardMaterial({
      color: 0x8FD8FF,
      metalness: 0.6,
      roughness: 0.4,
      emissive: 0x8FD8FF,
      emissiveIntensity: 0.3
    });

    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const x = Math.cos(angle) * 3;
      const y = Math.sin(angle) * 2;
      const z = Math.sin(angle * 0.5) * 1.5;

      const node = new THREE.Mesh(nodeGeometry, nodeMaterial.clone());
      node.position.set(x, y, z);
      node.userData['angle'] = angle;
      node.userData['baseY'] = y;
      this.databaseCore.add(node);
    }

    // Connection lines
    const connectionPoints: THREE.Vector3[] = [new THREE.Vector3(0, 0, 0)];
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      connectionPoints.push(
        new THREE.Vector3(
          Math.cos(angle) * 3,
          Math.sin(angle) * 2,
          Math.sin(angle * 0.5) * 1.5
        )
      );
    }
    connectionPoints.push(connectionPoints[1]!);

    const lineGeometry = new THREE.BufferGeometry().setFromPoints(connectionPoints);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x18D6C0,
      transparent: true,
      opacity: 0.4,
      linewidth: 2
    });
    const lines = new THREE.Line(lineGeometry, lineMaterial);
    this.databaseCore.add(lines);

    // Particle system
    const particleCount = 50;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 8;
      particlePositions[i + 1] = (Math.random() - 0.5) * 6;
      particlePositions[i + 2] = (Math.random() - 0.5) * 4;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x8FD8FF,
      size: 0.05,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.6
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    this.databaseCore.add(particles);

    this.scene.add(this.databaseCore);
  }

  private animate = (): void => {
    this.animationFrameId = requestAnimationFrame(this.animate);

    // Rotate database core
    this.databaseCore.rotation.x += 0.0005;
    this.databaseCore.rotation.z += 0.0008;

    // Animate orbiting nodes
    this.databaseCore.children.forEach((child, index) => {
      if (child instanceof THREE.Mesh && index > 0 && child.userData['angle'] !== undefined) {
        const speed = 0.001;
        child.userData['angle'] += speed;
        const x = Math.cos(child.userData['angle']) * 3;
        const y = child.userData['baseY'] + Math.sin(child.userData['angle'] * 0.5) * 0.5;
        const z = Math.sin(child.userData['angle'] * 0.5) * 1.5;
        child.position.set(x, y, z);
        child.rotation.x += 0.005;
        child.rotation.y += 0.005;
      }
    });

    // Mouse parallax
    this.databaseCore.rotation.x += (this.mouseY * 0.0001 - this.databaseCore.rotation.x) * 0.05;
    this.databaseCore.rotation.y += (this.mouseX * 0.0001 - this.databaseCore.rotation.y) * 0.05;

    this.renderer.render(this.scene, this.camera);
  };

  private onMouseMove(event: MouseEvent): void {
    this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
  }

  private onWindowResize(container: HTMLElement): void {
    const width = container.clientWidth;
    const height = container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  dispose(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.domElement.remove();
    }
  }
}
