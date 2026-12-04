import Image from "next/image";

const variants = {
  /** Square mark — navbar icon, service hub */
  mark: {
    src: "/assets/images/natsol-400x400.png",
    sizes: "128px",
  },
  /** High-res square — large / retina displays */
  markHi: {
    src: "/assets/images/natsol-1200x1200.png",
    sizes: "(max-width: 768px) 160px, 280px",
  },
  /** Horizontal lockup — navbar / footer brand */
  wide: {
    src: "/assets/images/natsol-wide.png",
    sizes: "(max-width: 640px) 280px, (max-width: 1024px) 360px, 420px",
  },
  /** Compact wide — compact headers */
  banner: {
    src: "/assets/images/natsol-400x160.png",
    sizes: "(max-width: 768px) 220px, 320px",
  },
} as const;

type Variant = keyof typeof variants;

type Props = {
  className?: string;
  variant?: Variant;
  priority?: boolean;
};

export default function Logo({
  className = "w-12 h-12",
  variant = "mark",
  priority,
}: Props) {
  const { src, sizes } = variants[variant];

  return (
    <span className={`relative inline-block ${className}`}>
      <Image
        src={src}
        alt="Natsol Consultant Kolkata"
        fill
        sizes={sizes}
        className="object-contain"
        priority={priority}
      />
    </span>
  );
}
