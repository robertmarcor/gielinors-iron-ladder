import Image from "next/image";
import React from "react";

type Props = { size: number };

export default function IronmanBadge({ size }: Props) {
  return (
    <Image
      src="/images/ui/badges/ironman-badge.png"
      alt="Ironman"
      className="pb-1.5"
      width={size}
      height={size}
    />
  );
}
