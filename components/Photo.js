import Image from "next/image";
import Parallasse from "./Parallasse";

// Foto con angoli smussati. Il contenitore definisce le dimensioni (es. aspect-[4/3] w-full),
// l'immagine lo riempie con object-cover; "position" sposta il punto focale (es. "50% 30%").
// Tutte le foto hanno l'effetto parallasse allo scorrimento (vedi Parallasse.js).
// zoom: la foto si ingrandisce leggermente al passaggio del mouse su un genitore con la classe "group".
export default function Photo({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  position = "50% 50%",
  priority = false,
  zoom = false,
}) {
  return (
    <Parallasse className={`cut-md bg-graphite ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${zoom ? "transition-transform duration-700 ease-out group-hover:scale-105" : ""}`}
        style={{ objectPosition: position }}
      />
    </Parallasse>
  );
}
