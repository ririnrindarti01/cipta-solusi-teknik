import gambar2 from "../assets/gambar2.png";
import { BUSINESS_INFO, HIGHLIGHTS, buildWaUrl } from "../data/services";

export function Hero() {
  return (
    <section id="beranda" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">{BUSINESS_INFO.name.toUpperCase()}</span>
          <h1>{BUSINESS_INFO.headline}</h1>
          <p className="hero-tagline">{BUSINESS_INFO.tagline}</p>
          <p className="hero-subnote">{BUSINESS_INFO.subnote}</p>

          <div className="hero-actions">
            <a
              href={buildWaUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
            <a href="#alamat" className="btn btn-ghost">
              Lihat Lokasi
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src={gambar2}
            alt="TV, kulkas, AC, mesin cuci, CCTV, konsol game, microwave, dan pompa air"
            className="hero-image"
          />
          <ul className="badge-list hero-badges">
            {HIGHLIGHTS.map((item) => (
              <li key={item.key} className="badge">
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}