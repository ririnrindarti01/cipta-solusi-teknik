import { BUSINESS_INFO, NAV_ITEMS, buildWaUrl } from "../data/services";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <BrandLogo variant="dark" />
            <strong>{BUSINESS_INFO.name}</strong>
          </div>
          <p className="footer-desc">{BUSINESS_INFO.headline}</p>
        </div>

        <nav aria-label="Navigasi footer">
          <h3 className="footer-heading">Navigasi</h3>
          <ul className="footer-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="footer-heading">Kontak & Alamat</h3>
          <p className="footer-meta">
            WhatsApp:{" "}
            <a href={buildWaUrl()} target="_blank" rel="noopener noreferrer">
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </p>
          <p className="footer-meta">Jam Kerja: {BUSINESS_INFO.hours}</p>
          <address className="footer-address">{BUSINESS_INFO.address}</address>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} {BUSINESS_INFO.name}. Hak Cipta Dilindungi.</p>
      </div>
    </footer>
  );
}