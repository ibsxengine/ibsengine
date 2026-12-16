import { SITE } from "@/lib/constants";
import Image from "next/image";

const MARK = {
  src: "/brand/ibs-mark.png",
  width: 1046,
  height: 782,
  alt: SITE.name,
} as const;

const LOCKUP = {
  src: "/brand/ibs-lockup.png",
  width: 1089,
  height: 914,
  alt: `${SITE.name}. ${SITE.tagline}`,
} as const;

type LogoSize = "header" | "footer";

type LogoProps = {
  size?: LogoSize;
  priority?: boolean;
  className?: string;
};

const SIZES: Record<LogoSize, string> = {
  /** Marca sin eslogan. 40px de alto, proporción original. */
  header: "h-10 w-auto",
  /** Logo completo. 70 % del ancho anterior: 84px en móvil, 105px desde 768px. */
  footer: "h-auto w-[84px] max-w-full object-contain object-left md:w-[105px]",
};

export function Logo({ size = "header", priority = false, className = "" }: LogoProps) {
  const asset = size === "footer" ? LOCKUP : MARK;

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      className={`${SIZES[size]} ${className}`}
      priority={priority}
      unoptimized
    />
  );
}
