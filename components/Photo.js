import Image from "next/image";

// Foto con angoli smussati. Il contenitore definisce le dimensioni (es. aspect-[4/3] w-full),
// l'immagine lo riempie con object-cover; "position" sposta il punto focale (es. "50% 30%").
export default function Photo({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  position = "50% 50%",
  priority = false,
}) {
  return (
    <div className={`cut-md relative overflow-hidden bg-graphite ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
