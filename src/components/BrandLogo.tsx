import { Link } from "react-router-dom";
import "./BrandLogo.css";

type BrandLogoProps = {
  to?: string;
  className?: string;
  /** Compact header mark vs larger home mark */
  size?: "sm" | "md" | "lg";
  alt?: string;
};

export function BrandLogo({
  to = "/",
  className = "",
  size = "md",
  alt = "AVORA",
}: BrandLogoProps) {
  const img = (
    <img
      src="/avora-logo.jpg"
      alt={alt}
      className={`brand-logo brand-logo--${size} ${className}`.trim()}
    />
  );

  if (to === "") return img;

  return (
    <Link to={to} className="brand-logo-link" aria-label="AVORA home">
      {img}
    </Link>
  );
}
