import Card from "./components/card";

export default function Home() {
  return (
    <div style={{ maxWidth: 1200, margin: "24px auto", padding: "0 16px" }}>
      
      {/* Carousel */}
      <div id="carousel" className="carousel slide" data-carousel="static">
        <div className="carousel-inner" style={{ display: "flex", overflowX: "auto", gap: 12 }}>
          <img src="/berita1.jpg" alt="Berita 1" style={{ borderRadius: 8 }} />
          <img src="/berita2.jpg" alt="Berita 2" style={{ borderRadius: 8 }} />
          <img src="/berita3.jpg" alt="Berita 3" style={{ borderRadius: 8 }} />
        </div>
      </div>

      {/* Konten Berita */}
      <section style={{ marginTop: 32 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Berita Terbaru</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus.</p>
        <img src="/berita1.jpg" alt="Berita Utama" style={{ borderRadius: 8, marginTop: 12 }} />
      </section>

      {/* Artikel Terkait */}
      <section style={{ marginTop: 32 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Artikel Terkait</h2>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <Card image="/berita1.jpg" title="Berita 1" />
          <Card image="/berita2.jpg" title="Berita 2" />
          <Card image="/berita3.jpg" title="Berita 3" />
        </div>
      </section>
    </div>
  );
}
