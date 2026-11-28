import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoIconProps {
  size?: number;
  className?: string;
  alt?: string;
}

/**
 * Shared ResumeForge brand icon rendered from the canonical `/logo.png` asset.
 */
export function BrandLogoIcon({
  size = 32,
  className,
  alt = "ResumeForge",
}: BrandLogoIconProps) {
  return (
    <Image
      src="/logo.png"
      alt={alt}
      width={size}
      height={size}
      priority
      className={cn("shrink-0 object-contain select-none", className)}
    />
  );
}
