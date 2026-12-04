import { Suspense, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  useGLTF,
  Environment,
  Sparkles,
  Html,
  Stars
} from '@react-three/drei';
import * as THREE from 'three';
import { useIsMobile } from '@/hooks/use-mobile';

// Original Sivan Statue - CENTER, MAIN FOCUS
const ShivaKovilModel = () => {
  const { scene } = useGLTF('/models/shiva-kovil.glb');
  const groupRef = useRef<THREE.Group>(null);
  const { camera, size } = useThree();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (scene && groupRef.current) {
      const box = new THREE.Box3().setFromObject(scene);
      const modelSize = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      scene.position.set(-center.x, -center.y, -center.z);

      const maxModelDim = Math.max(modelSize.x, modelSize.y, modelSize.z);
      const fovRad = (camera as THREE.PerspectiveCamera).fov * (Math.PI / 180);
      const cameraDistance = Math.abs((camera as THREE.PerspectiveCamera).position.z);
      const visibleHeight = 2 * Math.tan(fovRad / 2) * cameraDistance;
      const visibleWidth = visibleHeight * (size.width / size.height);
      const targetFit = Math.min(visibleWidth, visibleHeight) * 0.5;
      const scale = targetFit / maxModelDim;

      groupRef.current.scale.setScalar(0.01); // Start tiny for reveal

      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material) {
            const mat = child.material as THREE.MeshStandardMaterial;
            if (mat.metalness !== undefined) {
              mat.metalness = 0.1;
              mat.roughness = 0.7;
            }
            mat.needsUpdate = true;
          }
        }
      });

      // Animate reveal
      const targetScale = scale;
      let current = 0.01;
      const animate = () => {
        current += (targetScale - current) * 0.04;
        if (groupRef.current) {
          groupRef.current.scale.setScalar(current);
        }
        if (Math.abs(current - targetScale) > 0.001) {
          requestAnimationFrame(animate);
        } else {
          setRevealed(true);
        }
      };
      setTimeout(animate, 300);
    }
  }, [scene, camera, size]);

  return (
    <group ref={groupRef} position={[0, 0, 0]} rotation={[0, Math.PI * 1.35, 0]}>
      <primitive object={scene} onPointerOver={() => { }} onPointerOut={() => { }} onPointerMove={() => { }} />
    </group>
  );
};

// Shiva Lingam Model - LEFT SIDE
const ShivaLingamModel = () => {
  const { scene } = useGLTF('/models/shiva-lingam.glb');
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useEffect(() => {
    if (scene && groupRef.current) {
      const box = new THREE.Box3().setFromObject(scene);
      const modelSize = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      scene.position.set(-center.x, -center.y, -center.z);

      const maxModelDim = Math.max(modelSize.x, modelSize.y, modelSize.z);
      const fovRad = (camera as THREE.PerspectiveCamera).fov * (Math.PI / 180);
      const cameraDistance = Math.abs((camera as THREE.PerspectiveCamera).position.z);
      const visibleHeight = 2 * Math.tan(fovRad / 2) * cameraDistance;
      const targetFit = visibleHeight * 0.25;
      const targetScale = targetFit / maxModelDim;

      groupRef.current.scale.setScalar(0.01);

      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material) {
            const mat = child.material as THREE.MeshStandardMaterial;
            if (mat.metalness !== undefined) {
              mat.metalness = 0.3;
              mat.roughness = 0.5;
            }
            mat.needsUpdate = true;
          }
        }
      });

      // Delayed reveal
      let current = 0.01;
      const animate = () => {
        current += (targetScale - current) * 0.03;
        if (groupRef.current) groupRef.current.scale.setScalar(current);
        if (Math.abs(current - targetScale) > 0.001) requestAnimationFrame(animate);
      };
      setTimeout(animate, 800);
    }
  }, [scene, camera]);

  return (
    <group ref={groupRef} position={[-4, -1.5, -2]}>
      <primitive object={scene} />
    </group>
  );
};

// Nataraja Model - RIGHT SIDE
const NatarajaModel = () => {
  const { scene } = useGLTF('/models/nataraja.glb');
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useEffect(() => {
    if (scene && groupRef.current) {
      const box = new THREE.Box3().setFromObject(scene);
      const modelSize = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      scene.position.set(-center.x, -center.y, -center.z);

      const maxModelDim = Math.max(modelSize.x, modelSize.y, modelSize.z);
      const fovRad = (camera as THREE.PerspectiveCamera).fov * (Math.PI / 180);
      const cameraDistance = Math.abs((camera as THREE.PerspectiveCamera).position.z);
      const visibleHeight = 2 * Math.tan(fovRad / 2) * cameraDistance;
      const targetFit = visibleHeight * 0.25;
      const targetScale = targetFit / maxModelDim;

      groupRef.current.scale.setScalar(0.01);

      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material) {
            const mat = child.material as THREE.MeshStandardMaterial;
            if (mat.metalness !== undefined) {
              mat.metalness = 0.4;
              mat.roughness = 0.5;
            }
            mat.needsUpdate = true;
          }
        }
      });

      // Delayed reveal
      let current = 0.01;
      const animate = () => {
        current += (targetScale - current) * 0.03;
        if (groupRef.current) groupRef.current.scale.setScalar(current);
        if (Math.abs(current - targetScale) > 0.001) requestAnimationFrame(animate);
      };
      setTimeout(animate, 1200);
    }
  }, [scene, camera]);

  return (
    <group ref={groupRef} position={[4, -1.5, -2]} rotation={[0, -Math.PI * 0.1, 0]}>
      <primitive object={scene} />
    </group>
  );
};

// Refined Oil Lamp (smaller, subtler, optimized geometry)
const OilLamp = ({ position, scale = 0.5 }: { position: [number, number, number]; scale?: number }) => {
  const flameRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (flameRef.current) {
      flameRef.current.intensity = 0.8 + Math.sin(state.clock.elapsedTime * 4 + position[0]) * 0.3;
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Lamp base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.2, 0.08, 8]} />
        <meshBasicMaterial color="#8B6914" />
      </mesh>
      {/* Lamp stem */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.04, 0.1, 0.15, 8]} />
        <meshBasicMaterial color="#8B6914" />
      </mesh>
      {/* Lamp bowl */}
      <mesh position={[0, 0.22, 0]}>
        <sphereGeometry args={[0.08, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshBasicMaterial color="#B8860B" />
      </mesh>
      {/* Flame glow */}
      <pointLight
        ref={flameRef}
        position={[0, 0.35, 0]}
        color="#FF8C00"
        intensity={0.6}
        distance={3}
        decay={2}
      />
      {/* Flame mesh */}
      <mesh position={[0, 0.32, 0]}>
        <sphereGeometry args={[0.025, 4, 4]} />
        <meshBasicMaterial color="#FFA500" transparent opacity={0.9} />
      </mesh>
    </group>
  );
};

// Incense Smoke
const IncenseSmoke = ({ position }: { position: [number, number, number] }) => {
  return (
    <Sparkles
      count={8}
      scale={[0.8, 3, 0.8]}
      size={1.5}
      speed={0.2}
      opacity={0.1}
      color="#C0B090"
      position={position}
    />
  );
};

// Volumetric God Ray behind central statue
const GodRays = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.06 + Math.sin(state.clock.elapsedTime * 0.3) * 0.02;
    }
  });

  return (
    <group position={[0, 2, -4]}>
      {/* Central divine glow */}
      <mesh ref={meshRef}>
        <planeGeometry args={[8, 12]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={0.06}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Radial light rays */}
      {[...Array(8)].map((_, i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 4]} position={[0, 0, -0.1]}>
          <planeGeometry args={[0.3, 14]} />
          <meshBasicMaterial
            color="#FFD700"
            transparent
            opacity={0.02}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
};

// Vibhuti Particles
const VibhutiParticles = () => {
  return (
    <>
      <Sparkles
        count={40}
        scale={14}
        size={1.2}
        speed={0.15}
        opacity={0.25}
        color="#E8E4DC"
      />
      {/* Subtle golden dust on sides */}
      <Sparkles
        count={15}
        scale={[3, 5, 2]}
        size={1.5}
        speed={0.1}
        opacity={0.15}
        color="#FFD700"
        position={[-5, 0, -1]}
      />
      <Sparkles
        count={15}
        scale={[3, 5, 2]}
        size={1.5}
        speed={0.1}
        opacity={0.15}
        color="#FFD700"
        position={[5, 0, -1]}
      />
    </>
  );
};

// Divine Lighting
const DivineLighting = () => {
  const keyLightRef = useRef<THREE.DirectionalLight>(null);

  useFrame((state) => {
    if (keyLightRef.current) {
      keyLightRef.current.intensity = 2.0 + Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
    }
  });

  return (
    <>
      <directionalLight
        ref={keyLightRef}
        position={[3, 6, 6]}
        intensity={2.0}
        color="#FFFAF0"
      />
      <directionalLight position={[-5, 4, 3]} intensity={1.2} color="#F5EBD8" />
      <ambientLight intensity={0.7} color="#3D3528" />
      <pointLight position={[2, 1, 3]} intensity={0.6} color="#FFB347" distance={12} />
      <pointLight position={[-2, 1, 3]} intensity={0.6} color="#FFB347" distance={12} />
    </>
  );
};

// Camera Controller
const CameraController = () => {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 0.5, 12);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useFrame(() => {
    camera.lookAt(0, 0, 0);
  });

  return null;
};

// Loading screen
const Loader = () => {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
        <span className="text-gold/70 font-sanskrit tracking-widest text-base">
          ॐ நமசிவாய
        </span>
      </div>
    </Html>
  );
};

// Mobile-optimized scene with fewer effects
const MobileScene3D = () => {
  return (
    <>
      <CameraController />
      <fog attach="fog" args={['#080810', 25, 60]} />

      {/* Simplified lighting for mobile - fewer lights */}
      <directionalLight position={[3, 6, 6]} intensity={2.0} color="#FFFAF0" />
      <directionalLight position={[-5, 4, 3]} intensity={1.0} color="#F5EBD8" />
      <ambientLight intensity={0.8} color="#3D3528" />
      <hemisphereLight args={['#FFF8E8', '#2A2418', 0.6]} />
      <pointLight position={[0, 2, 4]} intensity={0.8} color="#FFB347" distance={12} />

      <Suspense fallback={<Loader />}>
        <ShivaKovilModel />
      </Suspense>

      {/* Just 2 lamps on mobile */}
      <OilLamp position={[-4, -2.8, 0]} scale={0.4} />
      <OilLamp position={[4, -2.8, 0]} scale={0.4} />

      <Environment preset="night" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#0A0A10" roughness={0.7} metalness={0.2} />
      </mesh>
    </>
  );
};

// Full desktop scene
const DesktopScene3D = () => {
  return (
    <>
      <CameraController />
      <fog attach="fog" args={['#080810', 25, 60]} />
      <DivineLighting />

      <Stars radius={80} depth={50} count={500} factor={3} saturation={0.1} fade speed={0.3} />

      <Suspense fallback={<Loader />}>
        <ShivaKovilModel />
      </Suspense>

      <OilLamp position={[-6, -2.8, 0]} scale={0.45} />
      <OilLamp position={[-4.5, -2.8, 1.5]} scale={0.4} />
      <OilLamp position={[6, -2.8, 0]} scale={0.45} />
      <OilLamp position={[4.5, -2.8, 1.5]} scale={0.4} />
      <OilLamp position={[-2, -2.8, 3.5]} scale={0.35} />
      <OilLamp position={[2, -2.8, 3.5]} scale={0.35} />

      <IncenseSmoke position={[-5.5, -1, -1]} />
      <IncenseSmoke position={[5.5, -1, -1]} />

      <VibhutiParticles />
      <Environment preset="night" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#0A0A10" roughness={0.6} metalness={0.3} />
      </mesh>
    </>
  );
};

// Main exported component
interface ShivaKovilSceneProps {
  scrollProgress: number;
}

const ShivaKovilScene = ({ scrollProgress }: ShivaKovilSceneProps) => {
  const isMobile = useIsMobile();

  return (
    <div
      className="fixed inset-0 w-full h-full"
      style={{ touchAction: 'none', pointerEvents: 'none', userSelect: 'none' }}
    >
      <Canvas
        shadows={!isMobile}
        camera={{
          position: [0, 0.5, 12],
          fov: 55,
          near: 0.1,
          far: 100
        }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: isMobile ? "low-power" : "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.5
        }}
        dpr={isMobile ? [1, 1] : [1, 1.5]}
        style={{ background: 'transparent', touchAction: 'none', pointerEvents: 'none', userSelect: 'none' }}
      >
        {isMobile ? <MobileScene3D /> : <DesktopScene3D />}
      </Canvas>
    </div>
  );
};

useGLTF.preload('/models/shiva-kovil.glb');

export default ShivaKovilScene;
