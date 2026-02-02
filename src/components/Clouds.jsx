import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Cloudsimg from "../assets/images/cloud-one.png";
import "../css/Clouds.css";

gsap.registerPlugin(ScrollTrigger);

export default function Clouds() {
  const containerRef = useRef();
  const cloudsRef1 = useRef();
  const cloudsRef2 = useRef();
  const cloudsRef3 = useRef();

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".home-banner",
          start: "25% top",
          end: "bottom bottom",

          // markers: true,

          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        ".Home-clouds-section img",
        {
          opacity: 0,
          zIndex: 1,
          y: 10,
        },
        {
          opacity: 1,
          zIndex: 100000,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "none",
        },
      );

      // tl.to(cloudsRef1.current, { y: -50, ease: "none" }, "<");
      // tl.to(cloudsRef2.current, { y: -30, ease: "none" }, "<");
      // tl.to(cloudsRef3.current, { y: -60, ease: "none" }, "<");
    },
    { scope: containerRef },
  );

  return (
    <section className="Home-clouds-section" ref={containerRef}>
      <img src={Cloudsimg} alt="clouds" className="clouds-1" ref={cloudsRef1} />
      <img src={Cloudsimg} alt="clouds" className="clouds-2" ref={cloudsRef2} />
      <img src={Cloudsimg} alt="clouds" className="clouds-3" ref={cloudsRef3} />
    </section>
  );
}
1;
