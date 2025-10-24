export default function Navbar() {
  return (
    <nav style={{ padding: "12px 16px", background: "#ffffff", borderBottom: "1px solid #e5e7eb" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 700, fontSize: 18 }}>Portal Berita Kampus</span>
        <div style={{ display: "flex", gap: 16 }}>
          <a href="#">Home</a>
          <a href="#">Berita</a>
          <a href="#">Tentang</a>
        </div>
      </div>
    </nav>
  );
}
