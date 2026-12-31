export const BUSINESS_INFO = {
    name: "Cipta Solusi Teknik",
    tagline: "Solusi Cepat, Hasil Maksimal",
    headline: "Jasa Perbaikan & Service Elektronik Rumah Tangga",
    subnote: "Home Service & Antar ke Bengkel",
    phoneDisplay: "0812-2154-8205",
    phoneWa: "6281221548205",
    hours: "Senin – Minggu, 08.00 – 17.00",
    address: "Jl. Cihanjuang Rahayu, Kp. Mokla RT 02 RW 13, Kec. Parongpong",
    mapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Cihanjuang+Rahayu,+Kp.+Mokla+RT+02+RW+13,+Parongpong",
    mapsEmbedUrl: "https://www.google.com/maps?q=Cihanjuang+Rahayu,+Parongpong,+Bandung+Barat&output=embed",
};

export const NAV_ITEMS = [
    { label: "Beranda", href: "#beranda" },
    { label: "Layanan", href: "#layanan" },
    { label: "Tentang Kami", href: "#tentang-kami" },
    { label: "Hubungi", href: "#hubungi" },
    { label: "Alamat", href: "#alamat" },
];

export const SERVICES = [{
        id: "tv-console",
        iconKey: "tvConsole",
        title: "TV & Console Game",
        description: "Perbaikan Smart TV, LED, LCD & konsol game.",
        waMessage: "Halo Cipta Solusi Teknik, saya ingin konsultasi perbaikan TV / Console Game.",
    },
    {
        id: "kulkas-microwave",
        iconKey: "kulkasMicrowave",
        title: "Kulkas & Microwave",
        description: "Service kulkas 1–2 pintu, freezer & microwave.",
        waMessage: "Halo Cipta Solusi Teknik, saya ingin konsultasi perbaikan Kulkas / Microwave.",
    },
    {
        id: "ac-mesin-cuci",
        iconKey: "acMesinCuci",
        title: "AC & Mesin Cuci",
        description: "Cuci AC, tambah freon & perbaikan mesin cuci.",
        waMessage: "Halo Cipta Solusi Teknik, saya ingin konsultasi service AC / Mesin Cuci.",
    },
    {
        id: "cctv-pompa",
        iconKey: "cctvPompa",
        title: "CCTV & Pompa Air",
        description: "Instalasi CCTV & service pompa air rumah tangga.",
        waMessage: "Halo Cipta Solusi Teknik, saya ingin konsultasi CCTV / Pompa Air.",
    },
];

export const HIGHLIGHTS = [
    { key: "tech", label: "Teknisi Profesional" },
    { key: "fast", label: "Respon Cepat" },
    { key: "warranty", label: "Garansi Service" },
    { key: "price", label: "Harga Bersahabat" },
];

export function buildWaUrl(customText) {
    const text =
        customText ||
        "Halo Cipta Solusi Teknik, saya ingin konsultasi jadwal service elektronik.";
    return `https://wa.me/${BUSINESS_INFO.phoneWa}?text=${encodeURIComponent(text)}`;
}