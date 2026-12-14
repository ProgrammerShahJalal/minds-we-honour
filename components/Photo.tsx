import Image from "next/image";
import { getInitials } from "@/lib/initials";

type PhotoProps = {
  src: string | null;
  name: string;
  sizes: string;
  className?: string;
  preload?: boolean;
};

export function Photo({
  src,
  name,
  sizes,
  className = "",
  preload = false,
}: PhotoProps) {
  const initials = getInitials(name);

  return (
    <div
      className={`relative overflow-hidden bg-[#EBE6EF] ${className}`}
      aria-label={src ? undefined : `${name} photo placeholder`}
    >
      {src ? (
        <Image
          src={src}
          alt={`Photo of ${name}`}
          fill
          sizes={sizes}
          preload={preload}
          loading={preload ? "eager" : "lazy"}
          fetchPriority={preload ? "high" : "auto"}
          decoding="async"
          className="object-cover object-top"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#DCECF8] to-[#EBE6EF]">
          <span
            aria-hidden="true"
            className="select-none font-semibold tracking-[-0.04em] text-[#223038]/45"
            style={{ fontSize: "clamp(1.5rem, 4vw, 2.75rem)" }}
          >
            {initials}
          </span>
          <span className="sr-only">{name} photo coming soon</span>
        </div>
      )}
    </div>
  );
}
