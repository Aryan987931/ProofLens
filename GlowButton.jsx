// Button with a spotlight that follows the cursor (or finger).
export default function GlowButton({ children, variant = "primary", ...props }) {
  const track = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <button className={`glow-btn ${variant}`} onPointerMove={track} onPointerDown={track} {...props}>
      <span>{children}</span>
    </button>
  );
}
