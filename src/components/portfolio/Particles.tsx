export function Particles() {
  const blobs = [
    { c: "from-primary/40 to-primary-glow/20", x: "10%", y: "20%", s: 380, d: "0s" },
    { c: "from-primary-glow/30 to-primary/10", x: "70%", y: "10%", s: 300, d: "-3s" },
    { c: "from-primary/30 to-primary-glow/10", x: "60%", y: "70%", s: 420, d: "-6s" },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      {blobs.map((b, i) => (
        <div
          key={i}
          className={`animate-float absolute rounded-full bg-gradient-to-br ${b.c} blur-3xl`}
          style={{
            left: b.x,
            top: b.y,
            width: b.s,
            height: b.s,
            animationDelay: b.d,
          }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_color-mix(in_oklab,_var(--foreground)_8%,_transparent)_1px,_transparent_0)] [background-size:32px_32px]" />
    </div>
  );
}
