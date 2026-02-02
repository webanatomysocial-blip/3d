import { useRef, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

import globeModel from "../assets/3dmodels/globe/airports_around_the_world.glb?url";

export default function Model() {
  const tourGroupRef = useRef();
  const globeRef = useRef();
  const { scene } = useGLTF(globeModel);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!tourGroupRef.current || !globeRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".home-banner",
          start: "top top",
          end: "+=1000px",
          scrub: 3,
        },
      });

      // Initial Tour Setup
      gsap.set(tourGroupRef.current.scale, { x: 1.5, y: 1.5, z: 1.5 });
      gsap.set(tourGroupRef.current.position, { x: 0, y: 0, z: 2.2 });
      gsap.set(globeRef.current.rotation, { x: 0.3, y: 0.1, z: 0 });

      tl.to(globeRef.current.scale, {
        x: 3,
        y: 3,
        z: 3,
        ease: "none",
      });

      //   tl.to(
      //     globeRef.current.rotation,
      //     {
      //       y: Math.PI * 2.07,
      //       ease: "none",
      //     },
      //     "a",
      //   )
      //     .to(
      //       tourGroupRef.current.scale,
      //       {
      //         x: 2.5,
      //         y: 2.5,
      //         z: 2.5,
      //       },
      //       "a",
      //     )
      //     .to(
      //       tourGroupRef.current.position,
      //       {
      //         x: 0,
      //         y: -0.05,
      //         z: 2.3,
      //       },
      //       "a",
      //     )
      //     .to(
      //       tourGroupRef.current.position,
      //       {
      //         x: 0,
      //         y: 0.5,
      //         z: 2.4,
      //       },
      //       "bo",
      //     )
      //     .to(
      //       globeRef.current.rotation,
      //       {
      //         y: Math.PI * 3.07,
      //         ease: "none",
      //       },
      //       "bo",
      //     );
    });

    return () => ctx.revert();
  }, []);

  useFrame((state, delta) => {
    if (!globeRef.current) return;

    const targetX = state.pointer.y * 0.1 + 0.3;
    const targetY = state.pointer.x * 0.1 + 0.1;

    globeRef.current.rotation.x = THREE.MathUtils.lerp(
      globeRef.current.rotation.x,
      targetX,
      delta * 4,
    );
    globeRef.current.rotation.y = THREE.MathUtils.lerp(
      globeRef.current.rotation.y,
      targetY,
      delta * 4,
    );
  });

  return (
    <group ref={tourGroupRef}>
      <primitive ref={globeRef} object={scene} />
    </group>
  );
}
