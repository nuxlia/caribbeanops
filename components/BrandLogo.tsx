import Image from "next/image";
import { assets } from "@/lib/assets";

type BrandLogoProps = {
  variant: "lockup" | "responsive";
  priority?: boolean;
  className?: string;
};

export function BrandLogo({ variant, priority = false, className }: BrandLogoProps) {
  if (variant === "lockup") {
    return (
      <Image
        src={assets.logotype}
        alt="CaribbeanOPS"
        width={3456}
        height={1152}
        priority={priority}
        className={className ?? "h-11 w-auto"}
      />
    );
  }

  return (
    <>
      <Image
        src={assets.logotype}
        alt="CaribbeanOPS"
        width={3456}
        height={1152}
        priority={priority}
        className="hidden h-9 w-auto lg:block"
      />
      <Image
        src={assets.icon}
        alt="CaribbeanOPS"
        width={256}
        height={256}
        priority={priority}
        className="h-9 w-9 lg:hidden"
      />
    </>
  );
}
