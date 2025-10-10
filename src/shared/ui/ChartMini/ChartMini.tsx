import { useEffect, useRef } from "react";
import st from "./ChartMini.module.scss";
import gsap from "gsap";

interface ChartMiniProps {
  leverage: number;
}

const ChartMini = ({ leverage }: ChartMiniProps) => {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current) return;

    const amplitude = Math.min(leverage / 2, 100);
    const timeline = gsap.timeline({ repeat: -1, yoyo: true });

    timeline.to(pathRef.current, {
      attr: { d: generateWavePath(amplitude) },
      duration: 2,
      ease: "sine.inOut",
    });

    return () => {
      timeline.kill();
    };
  }, [leverage]);

  return (
    <div className={st.ChartMini}>
      <svg viewBox="0 0 200 50" preserveAspectRatio="none">
        <path
          ref={pathRef}
          d={generateWavePath(leverage / 2)}
          stroke="#ff0000ff"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  );
};

function generateWavePath(amplitude: number) {
  const points = 20;
  const width = 200;
  const height = 60;
  const step = width / (points - 1);

  let d = `M0,${height / 2}`;
  const frequency = 1.5;

  for (let i = 1; i < points; i++) {
    const y =
      height / 2 + Math.pow(Math.sin(i * frequency), 3) * amplitude * 0.4;
    d += ` L${i * step},${y}`;
  }
  return d;
}

export default ChartMini;
