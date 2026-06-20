import { Star } from "lucide-react";

export function Stars({
  rating,
  className = "",
  size = 16,
}: {
  rating: number;
  className?: string;
  size?: number;
}) {
  const full = Math.round(rating);
  return (
    <div className={`flex items-center gap-0.5 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={
            i < full ? "fill-barber-500 text-barber-500" : "text-current opacity-25"
          }
        />
      ))}
    </div>
  );
}
