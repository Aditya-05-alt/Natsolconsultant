import Image from "next/image";

type Props = {
  src?: string;
  label: string;
  size: string;
  alt?: string;
  className?: string;
  contain?: boolean;
  round?: boolean;
  priority?: boolean;
};

/** Image space — shows photo when `src` is set, otherwise a labeled placeholder. */
export default function AssetSlot({
  src,
  label,
  size,
  alt,
  className = "",
  contain,
  round,
  priority,
}: Props) {
  const shape = round ? "rounded-full" : "";
  return (
    <div
      className={`relative overflow-hidden border border-geo-rule bg-geo-stone-deep ${shape} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? label}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className={contain ? "object-contain" : "object-cover"}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 border-2 border-dashed border-geo-teal/35 p-3 text-center">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-geo-teal">
            Image Slot
          </span>
          <span className="text-xs font-semibold text-geo-obsidian">{label}</span>
          <span className="font-mono text-[10px] text-geo-muted">{size}</span>
        </div>
      )}
    </div>
  );
}
