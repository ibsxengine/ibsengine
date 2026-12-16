"use client";

import Image from "next/image";

type CubeState = "rest" | "reading" | "consulting" | "proposing" | "waiting" | "executing" | "attention" | "open";

type Props = {
  size: number;
  className?: string;
  alt?: string;
  variant?: "nucleus" | "launcher";
  cubeState?: CubeState;
  priority?: boolean;
};

export function IBSCube({
  size,
  className = "",
  alt = "",
  variant = "nucleus",
  cubeState = "rest",
  priority = false,
}: Props) {
  const float = variant === "launcher" || cubeState === "rest" ? "" : "";
  return (
    <Image
      src="/brand/ibs-cube.png"
      alt={alt}
      width={size}
      height={size}
      sizes={`${size}px`}
      priority={priority}
      className={`h-auto w-auto object-contain ${float} ${className}`}
      data-variant={variant}
      data-cube-state={cubeState}
      loading={priority || variant === "nucleus" ? "eager" : undefined}
    />
  );
}
