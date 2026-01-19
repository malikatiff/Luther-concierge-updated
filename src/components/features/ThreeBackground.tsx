import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050505, 10, 50);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x050505, 1);
    containerRef.current.appendChild(renderer.domElement);

    // Create luxury car with chrome material and glimmer effect
    const carGroup = new THREE.Group();

    // Enhanced car shape with metallic chrome material
    const createCarShape = (x: number, y: number, z: number, scale: number) => {
      const group = new THREE.Group();

      // Chrome material with environment reflection
      const chromeMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        metalness: 0.95,
        roughness: 0.15,
        emissive: 0xCFB53B,
        emissiveIntensity: 0.1,
      });

      // Car body - sleeker design
      const bodyGeometry = new THREE.BoxGeometry(2.4, 0.5, 0.9);
      const body = new THREE.Mesh(bodyGeometry, chromeMaterial);
      group.add(body);

      // Car cabin - luxury sedan profile
      const cabinGeometry = new THREE.BoxGeometry(1.2, 0.6, 0.85);
      const cabin = new THREE.Mesh(cabinGeometry, chromeMaterial);
      cabin.position.set(-0.1, 0.5, 0);
      group.add(cabin);

      // Hood ornament
      const ornamentGeometry = new THREE.ConeGeometry(0.05, 0.15, 8);
      const ornamentMaterial = new THREE.MeshStandardMaterial({
        color: 0xCFB53B,
        metalness: 1,
        roughness: 0.1,
        emissive: 0xCFB53B,
        emissiveIntensity: 0.5,
      });
      const ornament = new THREE.Mesh(ornamentGeometry, ornamentMaterial);
      ornament.position.set(1.3, 0.3, 0);
      ornament.rotation.z = Math.PI / 2;
      group.add(ornament);

      // Chrome accent lines
      const accentGeometry = new THREE.BoxGeometry(2.2, 0.02, 0.02);
      const accentMaterial = new THREE.MeshBasicMaterial({
        color: 0xCFB53B,
      });
      const accent = new THREE.Mesh(accentGeometry, accentMaterial);
      accent.position.set(0, 0.1, 0.46);
      group.add(accent);

      // Wheels with gold rims
      const wheelGeometry = new THREE.TorusGeometry(0.25, 0.06, 8, 16);
      const wheelMaterial = new THREE.MeshStandardMaterial({
        color: 0x0a0a0a,
        metalness: 0.9,
        roughness: 0.2,
      });

      const rimGeometry = new THREE.TorusGeometry(0.25, 0.02, 8, 16);
      const rimMaterial = new THREE.MeshBasicMaterial({
        color: 0xCFB53B,
      });

      const createWheel = (x: number, y: number, z: number) => {
        const wheelGroup = new THREE.Group();
        const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        const rim = new THREE.Mesh(rimGeometry, rimMaterial);
        rim.position.set(0, 0, 0.03);
        wheelGroup.add(wheel);
        wheelGroup.add(rim);
        wheelGroup.position.set(x, y, z);
        wheelGroup.rotation.y = Math.PI / 2;
        return wheelGroup;
      };

      group.add(createWheel(-0.8, -0.35, 0.55));
      group.add(createWheel(0.8, -0.35, 0.55));
      group.add(createWheel(-0.8, -0.35, -0.55));
      group.add(createWheel(0.8, -0.35, -0.55));

      group.position.set(x, y, z);
      group.scale.setScalar(scale);
      
      return group;
    };

    // Main hero car - centered and larger
    const heroCar = createCarShape(0, 0, -3, 2);
    carGroup.add(heroCar);

    // Background cars
    const car2 = createCarShape(-10, 3, -10, 1.3);
    const car3 = createCarShape(10, -2, -12, 1.5);
    
    carGroup.add(car2, car3);
    scene.add(carGroup);

    // Enhanced geometric gold patterns with desaturated aesthetic
    const createGoldPattern = () => {
      const geometry = new THREE.OctahedronGeometry(0.4, 0);
      const material = new THREE.MeshStandardMaterial({
        color: 0xA68942,
        metalness: 0.8,
        roughness: 0.3,
        emissive: 0xCFB53B,
        emissiveIntensity: 0.3,
        wireframe: true,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 30 - 15
      );
      
      return mesh;
    };

    const patterns: THREE.Mesh[] = [];
    for (let i = 0; i < 30; i++) {
      const pattern = createGoldPattern();
      patterns.push(pattern);
      scene.add(pattern);
    }

    // Enhanced lighting setup for chrome effect
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    // Key light - golden
    const keyLight = new THREE.DirectionalLight(0xCFB53B, 1.2);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    // Rim light - cool tone
    const rimLight = new THREE.DirectionalLight(0x8899bb, 0.6);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    // Spotlight for glimmer effect
    const spotLight = new THREE.SpotLight(0xCFB53B, 2, 30, Math.PI / 6, 0.5);
    spotLight.position.set(0, 10, 5);
    scene.add(spotLight);

    // Point lights for additional highlights
    const pointLight1 = new THREE.PointLight(0xCFB53B, 0.8, 20);
    pointLight1.position.set(-5, 5, 3);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xA68942, 0.6, 20);
    pointLight2.position.set(5, -3, 5);
    scene.add(pointLight2);

    // Mouse movement handler for glimmer
    const handleMouseMove = (event: MouseEvent) => {
      mousePos.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mousePos.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const time = Date.now() * 0.0001;

      // Slow rotation of main car
      heroCar.rotation.y = Math.sin(time * 0.5) * 0.15;
      heroCar.rotation.z = Math.sin(time * 0.3) * 0.02;

      // Background cars subtle movement
      car2.rotation.y = Math.sin(time * 0.4) * 0.1;
      car3.rotation.y = Math.cos(time * 0.3) * 0.1;

      // Animate patterns with desaturated gold glow
      patterns.forEach((pattern, i) => {
        pattern.rotation.x += 0.003;
        pattern.rotation.y += 0.002;
        pattern.position.y += Math.sin(time * 2 + i * 0.5) * 0.002;
      });

      // Glimmer shader - spotlight follows cursor
      spotLight.position.x = mousePos.current.x * 10;
      spotLight.position.y = 10 - mousePos.current.y * 5;
      spotLight.lookAt(heroCar.position);

      // Point lights subtle animation
      pointLight1.intensity = 0.6 + Math.sin(time * 3) * 0.2;
      pointLight2.intensity = 0.4 + Math.cos(time * 2) * 0.2;

      // Camera movement - subtle parallax
      camera.position.x += (mousePos.current.x * 1.5 - camera.position.x) * 0.015;
      camera.position.y += (mousePos.current.y * 1.5 - camera.position.y) * 0.015;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      containerRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
