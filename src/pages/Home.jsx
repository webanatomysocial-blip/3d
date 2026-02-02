/* eslint-disable react/prop-types */
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { Suspense, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import MountainModel from "../components/MountainModel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Home() {
  const mountainRef = useRef(null);

  useGSAP(
    () => {
      if (!mountainRef.current) return;

      // Initial State
      gsap.set(mountainRef.current.scale, { x: 1, y: 1, z: 1 });
      gsap.set(mountainRef.current.position, { x: 5, y: 5, z: 5 });

      // Animation: Scale down and move up as user scrolls
      gsap.to(mountainRef.current.scale, {
        x: 0.6,
        y: 0.6,
        z: 0.6,
        ease: "none",
        scrollTrigger: {
          trigger: ".home-section",
          start: "top top",
          end: "+=200%",
          scrub: 1,
        },
      });

      gsap.to(mountainRef.current.position, {
        y: 30, // Move up
        ease: "none",
        scrollTrigger: {
          trigger: ".home-section",
          start: "top top",
          end: "+=200%",
          scrub: 1,
        },
      });
    },
    { dependencies: [] },
  );

  return (
    <>
      <div
        className="home-section"
        style={{ height: "400vh", position: "relative" }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            overflow: "hidden",
            background: "#87CEEB", // Skyblue background
          }}
        >
          <Canvas camera={{ position: [150, 60, 10], fov: 45 }}>
            <Suspense fallback={null}>
              <ambientLight intensity={1.5} />
              <directionalLight position={[5, 10, 5]} intensity={2} />
              <Environment preset="city" />

              <MountainModel ref={mountainRef} />
            </Suspense>
          </Canvas>
        </div>
      </div>

      {/* Spacer or Next Content */}
      <div
        style={{
          height: "100vh",
          background: "#050505",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
        }}
      >
        <h1>Next Section</h1>
      </div>
    </>
  );
}
