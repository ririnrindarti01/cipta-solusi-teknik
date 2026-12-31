import { BUSINESS_INFO, buildWaUrl } from "../data/services";

export function MobileStickyCta() {
  return (
    <div className="mobile-sticky-cta" role="region" aria-label="Kontak cepat">
      <a
        href={buildWaUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary btn-block"
      >
        WhatsApp {BUSINESS_INFO.phoneDisplay}
      </a>
    </div>
  );
}