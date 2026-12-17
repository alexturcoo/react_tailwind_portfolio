import Image from "next/image";
import portrait from "../public/optimized/portrait.webp";

// A decorative circular genome plot. The tracks are illustrative, not patient data.
const bands = [
  // start angle, end angle, ink
  [0, 34, "pine"], [35.5, 48, "sage"], [49.5, 55, "gold"],
  [57, 89, "teal"], [90.5, 96, "pine"], [98, 115, "sage"],
  [117, 121, "gold"], [122.5, 149, "pine"], [151, 164, "teal"],
  [165.5, 172, "sage"], [174, 188, "gold"], [190, 227, "teal"],
  [228.5, 242, "pine"], [244, 251, "sage"], [253, 275, "gold"],
  [277, 307, "pine"], [309, 318, "teal"], [320, 337, "sage"],
  [338.5, 342, "pine"], [344, 358, "teal"],
];

function point(angle, radius) {
  const radians = (angle - 90) * Math.PI / 180;
  return [250 + Math.cos(radians) * radius, 250 + Math.sin(radians) * radius]
    .map((value) => value.toFixed(1)).join(" ");
}

function radialLines(count, radius, length) {
  return Array.from({ length: count }, (_, i) => {
    const angle = i * 360 / count;
    return `M${point(angle, radius)}L${point(angle, radius + length(i))}`;
  }).join("");
}

const ticks = radialLines(240, 227, (i) => i % 10 ? (i % 5 ? 4 : 8) : 13);
const histogram = radialLines(420, 187, (i) => {
  const signal = Math.sin(i / 9) + Math.cos(i / 4) + Math.sin(27 * i);
  return 2 + Math.abs(signal) * 6;
});

export function GenomePortrait() {
  return (
    <div className="genome-portrait">
      <svg className="genome-tracks" viewBox="0 0 500 500" fill="none" aria-hidden="true">
        <path d={ticks} stroke="var(--pine)" strokeWidth="1" opacity=".7" />
        {bands.map(([start, end, color]) => (
          <path
            key={start}
            stroke={`var(--${color})`}
            strokeWidth="11"
            d={`M${point(start, 216)}A216 216 0 0 1 ${point(end, 216)}`}
          />
        ))}
        <circle cx="250" cy="250" r="205" stroke="var(--sage)" strokeWidth=".7" />
        <path d={histogram} stroke="var(--teal)" strokeWidth="1.65" />
        <circle cx="250" cy="250" r="184" stroke="var(--teal)" strokeWidth=".8" />
      </svg>
      <div className="portrait-photo">
        <Image src={portrait} alt="Alexander Turco" fill sizes="(max-width: 760px) 58vw, 355px" priority />
      </div>
    </div>
  );
}
