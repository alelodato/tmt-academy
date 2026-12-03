// Riquadro segnaposto per le foto: la didascalia descrive la foto da inserire
export default function PhotoPlaceholder({ caption, className = "", light = false }) {
  return (
    <div
      role="img"
      aria-label={`Foto da inserire: ${caption}`}
      className={`cut-md relative flex items-end overflow-hidden ${
        light ? "bg-[#dcdcd4] text-olive" : "bg-graphite text-stone"
      } ${className}`}
      style={{
        backgroundImage: light
          ? "repeating-linear-gradient(135deg, transparent 0 14px, rgba(47,74,40,0.07) 14px 15px)"
          : "repeating-linear-gradient(135deg, transparent 0 14px, rgba(98,136,125,0.12) 14px 15px)",
      }}
    >
      <span className="m-3 border-l-2 border-sage bg-black/70 px-3 py-1.5 font-body text-xs leading-snug text-stone">
        FOTO · {caption}
      </span>
    </div>
  );
}
