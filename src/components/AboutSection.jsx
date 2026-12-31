import { BUSINESS_INFO, HIGHLIGHTS } from "../data/services";

export function AboutSection() {
  return (
    <section id="tentang-kami" className="section section-alt">
      <div className="container">
        <h2>Tentang Kami</h2>
        <p className="about-copy">
          {BUSINESS_INFO.name} adalah penyedia jasa perbaikan dan service
          elektronik rumah tangga terpercaya. Kami melayani perbaikan TV, kulkas,
          AC, mesin cuci, CCTV, console game, microwave, dan pompa air dengan
          teknisi profesional, respon cepat, harga bersahabat, dan garansi
          service untuk setiap pengerjaan.
        </p>

        <div className="pillars-grid">
          {HIGHLIGHTS.slice(0, 3).map((item) => (
            <div key={item.key} className="pillar-card">
              <strong>{item.label}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}