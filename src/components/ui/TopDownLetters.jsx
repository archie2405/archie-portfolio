const FONT_FAMILY =
  "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";

export default function TopDownLetters({
  text = "Hello world",
  staggerDelay = 3,
  distance = 46,
  fontSize = 72,
  color = "#171717",
  fontWeight = 600,
  speed = 1,
  fps = 30,
  background = "white",
  className,
}) {
  const safeSpeed = Math.max(0.01, speed);
  const frameMs = 1000 / fps;
  const enterMs = (12 * frameMs) / safeSpeed;
  const charStaggerMs = (staggerDelay * frameMs) / safeSpeed;

  return (
    <div
      className={className}
      style={{
        alignItems: "center",
        background,
        display: "flex",
        inset: 0,
        justifyContent: "center",
        position: "absolute",
      }}
    >
      <style>{`
        @keyframes top-down-letters-in {
          from { opacity: 0; transform: translateY(-${distance}px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <span
        style={{
          color,
          fontFamily: FONT_FAMILY,
          fontSize,
          fontWeight,
          letterSpacing: "-0.03em",
        }}
      >
        {[...text].map((char, index) => (
          <span
            key={`${char}-${index}`}
            style={{
              animation: `top-down-letters-in ${enterMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${index * charStaggerMs}ms both`,
              display: "inline-block",
              whiteSpace: "pre",
            }}
          >
            {char}
          </span>
        ))}
      </span>
    </div>
  );
}
