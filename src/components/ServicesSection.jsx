// src/components/ServicesSection.jsx
import { SERVICES, } from "../data/services";
import { ServiceIcons } from "./ServiceIcons";

export function ServicesSection() {
  return (
    <section id="layanan" className="section">
      <div className="container">
        <div className="section-head">
          <h2>Layanan Kami</h2>
          <p>Pilih kategori perangkat untuk konsultasi cepat via WhatsApp.</p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <article key={service.id} className="service-card">
              <ServiceIcons iconKey={service.iconKey} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
             
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}