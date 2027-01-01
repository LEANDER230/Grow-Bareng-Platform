export function GrowBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-16" : "h-10";
  return (
    <img
      src="/logo-grow-bareng.png"
      alt="Grow Bareng"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function BacaBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-16" : "h-10";
  return (
    <img
      src="/logo-baca-bareng.png"
      alt="Baca Bareng Club"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function HoursAndMilesLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-16" : "h-10";
  return (
    <img
      src="/logo-hours-and-miles.png"
      alt="Hours & Miles"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function BeraniMulaiLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-16" : "h-10";
  return (
    <img
      src="/logo-berani-mulai.png"
      alt="Berani Mulai Festival"
      className={`${height} w-auto object-contain`}
    />
  );
}
