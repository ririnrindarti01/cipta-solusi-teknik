import logoRumahBiru from "../assets/logo rumah biru1.png";

export function BrandLogo({ variant = "light" }) {
  return (
    <span className="brand-logo" aria-hidden="true">
      <img
        src={logoRumahBiru}
        alt=""
        className={`brand-img ${variant === "dark" ? "brand-img--inverted" : ""}`}
      />
    </span>
  );
}