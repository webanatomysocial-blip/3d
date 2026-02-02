import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SplitText = ({
  text,
  className = "",
  style = {},
  delay = 50,
  duration = 1.25,
  ease = "power3.out",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "center",
  onLetterAnimationComplete,
}) => {
  const containerRef = useRef(null);
  const lettersRef = useRef([]);

  useGSAP(
    () => {
      if (lettersRef.current.length === 0) return;

      const startPct = (1 - threshold) * 100;
      // Simple approximation for rootMargin calculation if needed,
      // but simpler to just use a fixed start for now to ensure visibility
      const start = `top ${startPct}%`;

      gsap.fromTo(
        lettersRef.current,
        { ...from },
        {
          ...to,
          duration,
          ease,
          stagger: delay / 1000,
          scrollTrigger: {
            trigger: containerRef.current,
            start: start,
            toggleActions: "play none none reverse",
          },
          onComplete: onLetterAnimationComplete,
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [
        text,
        delay,
        duration,
        ease,
        JSON.stringify(from),
        JSON.stringify(to),
      ],
    },
  );

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        ...style,
        textAlign,
        display: "inline-block",
        overflow: "hidden",
        verticalAlign: "top", // Ensures alignment
      }}
    >
      {text.split(" ").map((word, i, arr) => (
        <span key={i} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
          {word.split("").map((char, j) => (
            <span
              key={j}
              ref={(el) => {
                if (el) lettersRef.current.push(el);
              }}
              style={{ display: "inline-block" }}
            >
              {char}
            </span>
          ))}
          {/* Add space after word unless it's the last one */}
          {i < arr.length - 1 && (
            <span style={{ display: "inline-block" }}>&nbsp;</span>
          )}
        </span>
      ))}
    </div>
  );
};

export default SplitText;
