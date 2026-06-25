const particles = [
  [8, 16, 2, 0.1],
  [18, 62, 3, 0.3],
  [26, 28, 2, 1.1],
  [34, 78, 1, 0.8],
  [44, 12, 2, 1.6],
  [51, 55, 3, 0.5],
  [62, 33, 2, 1.2],
  [68, 84, 1, 0.4],
  [76, 20, 2, 1.7],
  [84, 66, 3, 0.9],
  [91, 41, 2, 1.3],
  [12, 86, 1, 1.9],
  [39, 43, 2, 2.1],
  [57, 8, 1, 1.5],
  [72, 51, 2, 0.2],
  [94, 14, 1, 0.7],
];

export function ParticleField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map(([left, top, size, delay]) => (
        <span
          key={`${left}-${top}`}
          className="absolute rounded-full bg-white/70 shadow-[0_0_22px_rgba(255,255,255,0.45)] particle-drift"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: `${size}px`,
            height: `${size}px`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}
