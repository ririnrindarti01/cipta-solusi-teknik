import { BUSINESS_INFO, buildWaUrl } from "../data/services";

export function ContactLocationSection() {
  return (
    <section className="section">
      <div className="container contact-grid">
        <article id="hubungi" className="info-card">
          <h2>Hubungi</h2>
          <a
            href={buildWaUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="phone-link"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>
          <p className="hours-text">{BUSINESS_INFO.hours}</p>
          <p className="muted-copy">
            Hubungi kami melalui WhatsApp untuk konsultasi kerusakan dan jadwal
            kunjungan teknisi.
          </p>
          <a
            href={buildWaUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Chat WhatsApp Sekarang
          </a>
        </article>

        <article id="alamat" className="info-card">
          <h2>Alamat</h2>
          <address className="address-text">{BUSINESS_INFO.address}</address>

          <div className="map-frame-wrap">
            <iframe
              title="Peta Lokasi Cipta Solusi Teknik"
              src={BUSINESS_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <a
            href={BUSINESS_INFO.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link"
          >
            Buka di Google Maps
          </a>
        </article>
      </div>
    </section>
  );
}