import { useRef, useLayoutEffect } from "react";
import { useGLTF, useTexture, Cloud } from "@react-three/drei";
import mountainModel from "../assets/3dmodels/mountains/stone__mountain.glb?url";
import noiseTexture from "../assets/3dmodels/noise.webp";

export default function MountainModel(props) {
  const group = useRef();
  const { scene } = useGLTF(mountainModel);
  const noise = useTexture(noiseTexture);

  useLayoutEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child.isMesh) {
          // Apply noise texture to normals
          child.material.normalMap = noise;
          child.material.needsUpdate = true;
        }
      });
    }
  }, [scene, noise]);

  return (
    <group ref={group} {...props}>
      <primitive object={scene} scale={300} />

      {/* Massive Base/Back Cloud - Moved Up to cover bottom */}
      <Cloud
        opacity={0.5}
        speed={0}
        width={1000}
        depth={1000}
        segments={20}
        position={[0, -80, 0]}
        scale={50}
      />
      {/* Left Cloud - Closer and Larger */}
      <Cloud
        opacity={0.5}
        speed={0}
        width={500}
        depth={500}
        segments={20}
        position={[-150, -80, 0]}
        scale={10}
      />
      {/* Right Cloud - Closer and Larger */}
      <Cloud
        opacity={0.5}
        speed={0}
        width={500}
        depth={500}
        segments={20}
        position={[150, -80, 0]}
        scale={10}
      />
      {/* Top/Front Cloud - Moved DOWN to fill middle/bottom */}
      <Cloud
        opacity={0.5}
        speed={0}
        width={1000}
        depth={500}
        segments={20}
        position={[0, -80, 100]}
        scale={10}
      />
    </group>
  );
}
