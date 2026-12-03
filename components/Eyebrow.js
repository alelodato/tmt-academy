export default function Eyebrow({ children, light = false, className = "" }) {
  return (
    <p
      className={`flex items-center gap-3 font-heading text-sm font-semibold uppercase tracking-[0.25em] ${
        light ? "text-olive" : "text-stone"
      } ${className}`}
    >
      <span aria-hidden="true" className="inline-block h-2.5 w-2.5 shrink-0 rotate-45 bg-sage" />
      {children}
    </p>
  );
}
