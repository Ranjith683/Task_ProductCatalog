import { useState } from "react";

const CATALOG = [
  {
    id: 1,
    category: "Cars",
    name: "Ferrari 488 GTB",
    image:
      "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&q=80",
    description:
      "Mid-engine sports car with twin-turbo V8 and razor-sharp handling.",
    props: [
      { key: "Engine", val: "3.9L Twin-Turbo V8" },
      { key: "Power", val: "660 hp" },
      { key: "0–100 km/h", val: "3.0 s" },
      { key: "Top Speed", val: "330 km/h" },
      { key: "Torque", val: "760 Nm" },
      { key: "Transmission", val: "7-speed DCT" },
      { key: "RPM", val: "8000 rpm" },
    ],
  },
  {
    id: 2,
    category: "Cars",
    name: "Porsche 911 Turbo S",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    description:
      "Iconic sports car blending everyday usability with supercar performance.",
    props: [
      { key: "Engine", val: "3.8L Flat-6 Biturbo" },
      { key: "Power", val: "650 hp" },
      { key: "0–100 km/h", val: "2.7 s" },
      { key: "Top Speed", val: "330 km/h" },
      { key: "Torque", val: "800 Nm" },
      { key: "Transmission", val: "8-speed PDK" },
      { key: "RPM", val: "7200 rpm" },
    ],
  },
  {
    id: 3,
    category: "Cars",
    name: "BMW M3 Competition",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
    description:
      "Track-focused sedan with aggressive aerodynamics and inline-6 power.",
    props: [
      { key: "Engine", val: "3.0L Inline-6 Biturbo" },
      { key: "Power", val: "510 hp" },
      { key: "0–100 km/h", val: "3.9 s" },
      { key: "Top Speed", val: "290 km/h" },
      { key: "Torque", val: "650 Nm" },
      { key: "Transmission", val: "8-speed M-DCT" },
      { key: "RPM", val: "7200 rpm" },
    ],
  },
  {
    id: 4,
    category: "Bikes",
    name: "Ducati Panigale V4",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    description:
      "MotoGP-derived superbike with a 1103cc V4 Desmosedici engine.",
    props: [
      { key: "Engine", val: "1103cc V4" },
      { key: "Power", val: "214 hp" },
      { key: "Weight", val: "198 kg" },
      { key: "Top Speed", val: "299 km/h" },
      { key: "Torque", val: "124 Nm" },
      { key: "Frame", val: "Aluminum monocoque" },
      { key: "Brakes", val: "Brembo Stylema" },
    ],
  },
  {
    id: 5,
    category: "Bikes",
    name: "Kawasaki Ninja H2R",
    image:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&q=80",
    description:
      "Track-only hypersport powered by a supercharged inline-4 engine.",
    props: [
      { key: "Engine", val: "998cc Supercharged I4" },
      { key: "Power", val: "310 hp" },
      { key: "Weight", val: "216 kg" },
      { key: "Top Speed", val: "400 km/h" },
      { key: "Torque", val: "165 Nm" },
      { key: "Compression", val: "8.5:1" },
      { key: "Brakes", val: "Brembo monobloc" },
    ],
  },
  {
    id: 6,
    category: "Bikes",
    name: "Royal Enfield Himalayan",
    image:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&q=80",
    description:
      "Adventure tourer with long-travel suspension built for off-road trails.",
    props: [
      { key: "Engine", val: "411cc Single" },
      { key: "Power", val: "24.3 hp" },
      { key: "Weight", val: "182 kg" },
      { key: "Fuel Tank", val: "15 L" },
      { key: "Torque", val: "32 Nm" },
      { key: "Ground Clearance", val: "220 mm" },
      { key: "Seat Height", val: "800 mm" },
    ],
  },
  {
    id: 7,
    category: "Phones",
    name: "Apple iPhone 16 Pro",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80",
    description: "Flagship iPhone with titanium chassis and A18 Pro chip.",
    props: [
      { key: "Display", val: '6.3" OLED ProMotion' },
      { key: "Chip", val: "A18 Pro" },
      { key: "RAM", val: "8 GB" },
      { key: "Storage", val: "Up to 1 TB" },
      { key: "Main Camera", val: "48 MP Fusion" },
      { key: "Lens Type", val: "Triple camera system" },
      { key: "Battery", val: "4685 mAh" },
    ],
  },
  {
    id: 8,
    category: "Phones",
    name: "Samsung Galaxy S25 Ultra",
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",
    description: "Android flagship with built-in S Pen and 200 MP camera.",
    props: [
      { key: "Display", val: '6.9" Dynamic AMOLED' },
      { key: "Chip", val: "Snapdragon 8 Elite" },
      { key: "RAM", val: "12 GB" },
      { key: "Storage", val: "Up to 1 TB" },
      { key: "Main Camera", val: "200 MP" },
      { key: "Lens Type", val: "Quad camera system" },
      { key: "Battery", val: "5000 mAh" },
    ],
  },
  {
    id: 9,
    category: "Phones",
    name: "Google Pixel 9 Pro",
    image:
      "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=600&q=80",
    description:
      "AI-first flagship with Tensor G4 and best-in-class camera processing.",
    props: [
      { key: "Display", val: '6.3" LTPO OLED' },
      { key: "Chip", val: "Tensor G4" },
      { key: "RAM", val: "16 GB" },
      { key: "Storage", val: "Up to 512 GB" },
      { key: "Main Camera", val: "50 MP" },
      { key: "Lens Type", val: "Triple camera" },
      { key: "Battery", val: "4700 mAh" },
    ],
  },
  {
    id: 10,
    category: "Computers",
    name: "Apple MacBook Pro M4",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
    description:
      "Pro-level laptop powered by M4 chip for creative professionals.",
    props: [
      { key: "Processor", val: "Apple M4 Pro" },
      { key: "RAM", val: "24 GB Unified" },
      { key: "Storage", val: "512 GB SSD" },
      { key: "Display", val: '14.2" Liquid Retina XDR' },
      { key: "GPU", val: "20-core GPU" },
      { key: "Battery Life", val: "Up to 22 hr" },
      { key: "Ports", val: "3x Thunderbolt 4" },
    ],
  },
  {
    id: 11,
    category: "Computers",
    name: "Dell XPS 15",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
    description:
      "Premium Windows laptop with OLED display and Intel Core Ultra.",
    props: [
      { key: "Processor", val: "Intel Core Ultra 9" },
      { key: "RAM", val: "32 GB DDR5" },
      { key: "Storage", val: "1 TB NVMe SSD" },
      { key: "Display", val: '15.6" OLED 3.5K' },
      { key: "GPU", val: "NVIDIA RTX 4060" },
      { key: "Battery Life", val: "Up to 13 hr" },
      { key: "Ports", val: "2x Thunderbolt 4, USB-A" },
    ],
  },
  {
    id: 12,
    category: "Computers",
    name: "Asus ROG Zephyrus G16",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
    description:
      "Gaming laptop with Ryzen AI 9 and RTX 4090 in an ultraslim chassis.",
    props: [
      { key: "Processor", val: "AMD Ryzen AI 9 HX 370" },
      { key: "RAM", val: "32 GB DDR5" },
      { key: "Storage", val: "2 TB NVMe SSD" },
      { key: "Display", val: '16" QHD+ 240 Hz' },
      { key: "GPU", val: "NVIDIA RTX 4090" },
      { key: "Battery Life", val: "Up to 10 hr" },
      { key: "Ports", val: "USB-C, HDMI 2.1, USB-A" },
    ],
  },
];

const CAT_COLORS = { Cars: "#e8573f", Bikes: "#3fb8e8", Phones: "#8b5cf6", Computers: "#22c55e" };
const CAT_ICONS = { Cars: "🚗", Bikes: "🏍️", Phones: "📱", Computers: "💻" };

function Badge({ category }) {
  const color = CAT_COLORS[category] || "#888";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 500, padding: "3px 9px", borderRadius: 20, background: color + "22", color }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, display: "inline-block" }} />
      {category}
    </span>
  );
}

function ItemCard({ item, onClick }) {
  const preview = item.props.slice(0, 3);
  return (
    <div onClick={() => onClick(item)} style={{ background: "#161616", border: "1px solid #2a2a2a", borderRadius: 12, overflow: "hidden", cursor: "pointer", position: "relative", transition: "transform .2s, border-color .2s" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = "#333"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = "#2a2a2a"; }}>
      {item.image
        ? <img src={item.image} alt={item.name} style={{ width: "100%", height: 140, objectFit: "cover", display: "block" }} />
        : <div style={{ width: "100%", height: 140, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, background: "#1e1e1e" }}>{CAT_ICONS[item.category]}</div>
      }
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ marginBottom: 8 }}><Badge category={item.category} /></div>
        <div style={{ fontFamily: "sans-serif", fontWeight: 600, fontSize: 14, marginBottom: 8, color: "#f0ede6" }}>{item.name}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {preview.map(p => (
            <div key={p.key} style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5 }}>
              <span style={{ color: "#555" }}>{p.key}</span>
              <span style={{ color: "#888", fontSize: 11, maxWidth: 120, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.val}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", top: 12, right: 12, width: 26, height: 26, borderRadius: "50%", background: "rgba(0,0,0,0.5)", border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "center", color: "#888", fontSize: 12 }}>→</div>
    </div>
  );
}

function DetailPage({ item, onBack }) {
  const color = CAT_COLORS[item.category] || "#888";
  return (
    <div style={{ padding: "32px 24px 60px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", gap: 20, marginBottom: 32, flexWrap: "wrap" }}>
        <div style={{ width: 260, minWidth: 200, height: 180, borderRadius: 12, overflow: "hidden", background: "#1e1e1e", border: "1px solid #2a2a2a", flexShrink: 0 }}>
          {item.image ? <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64 }}>{CAT_ICONS[item.category]}</div>}
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ marginBottom: 14 }}><Badge category={item.category} /></div>
          <h1 style={{ fontFamily: "sans-serif", fontWeight: 800, fontSize: "clamp(22px,4vw,34px)", letterSpacing: -1, lineHeight: 1.1, color: "#f0ede6", marginBottom: 10 }}>{item.name}</h1>
          <p style={{ fontSize: 14, color: "#888", lineHeight: 1.6 }}>{item.description}</p>
        </div>
      </div>
      <div style={{ background: "#161616", border: "1px solid #2a2a2a", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ fontWeight: 700, fontSize: 13, letterSpacing: "0.5px", textTransform: "uppercase", color: "#888", padding: "16px 20px 12px", borderBottom: "1px solid #2a2a2a" }}>Specifications</div>
        <div>
          {item.props.map((p, i) => (
            <div key={p.key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px", borderBottom: i < item.props.length - 1 ? "1px solid #2a2a2a" : "none" }}>
              <span style={{ fontSize: 13, color: "#888" }}>{p.key}</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: "#f0ede6" }}>{p.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const categories = ["All", ...new Set(CATALOG.map(i => i.category))];

  const filtered = CATALOG.filter(item => {
    const matchCat = activeFilter === "All" || item.category === activeFilter;
    const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const grouped = {};
  filtered.forEach(item => { if (!grouped[item.category]) grouped[item.category] = []; grouped[item.category].push(item); });

  if (selectedItem) {
    return (
      <div style={{ background: "#0d0d0d", minHeight: "100vh", color: "#f0ede6" }}>
        <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(13,13,13,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #2a2a2a", padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: -0.5 }}>Catalog<span style={{ color: "#e8573f" }}>X</span></span>
          <button onClick={() => setSelectedItem(null)} style={{ background: "none", border: "1px solid #333", color: "#888", fontSize: 13, padding: "6px 14px", borderRadius: 6, cursor: "pointer" }}>← Back to catalog</button>
        </nav>
        <DetailPage item={selectedItem} onBack={() => setSelectedItem(null)} />
      </div>
    );
  }

  return (
    <div style={{ background: "#0d0d0d", minHeight: "100vh", color: "#f0ede6" }}>
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(13,13,13,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #2a2a2a", padding: "0 24px", height: 56, display: "flex", alignItems: "center" }}>
        <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: -0.5 }}>Catalog<span style={{ color: "#e8573f" }}>X</span></span>
      </nav>
      <div style={{ padding: "40px 24px 60px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 48 }}>
          <h1 style={{ fontSize: "clamp(32px,6vw,56px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Browse the<br /><span style={{ color: "#e8573f" }}>Catalog</span></h1>
          <p style={{ marginTop: 12, fontSize: 15, color: "#888", maxWidth: 460, lineHeight: 1.6 }}>Explore cars, bikes, phones, and computers. Every spec, every detail.</p>
        </div>

        <div style={{ position: "relative", marginBottom: 24 }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#555", fontSize: 15 }}>🔍</span>
          <input type="text" placeholder="Search by name or category…" value={search} onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", background: "#161616", border: "1px solid #2a2a2a", borderRadius: 8, padding: "10px 14px 10px 38px", fontSize: 14, color: "#f0ede6", outline: "none", fontFamily: "inherit" }} />
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
          {categories.map(cat => {
            const color = cat === "All" ? "#f0ede6" : CAT_COLORS[cat] || "#888";
            const isActive = cat === activeFilter;
            return (
              <button key={cat} onClick={() => setActiveFilter(cat)}
                style={{ background: isActive ? "#252525" : "#161616", border: `1px solid ${isActive ? "#333" : "#2a2a2a"}`, color: isActive ? "#f0ede6" : "#888", fontSize: 12, padding: "6px 14px", borderRadius: 20, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
                {cat !== "All" && <span style={{ width: 7, height: 7, borderRadius: "50%", background: color, display: "inline-block" }} />}
                {cat}
              </button>
            );
          })}
        </div>

        {filtered.length === 0
          ? <p style={{ color: "#888", fontSize: 14, padding: "32px 0" }}>No items match your search.</p>
          : activeFilter === "All"
            ? Object.entries(grouped).map(([cat, items]) => (
              <section key={cat} style={{ marginBottom: 52 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, paddingBottom: 14, borderBottom: "1px solid #2a2a2a" }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: CAT_COLORS[cat] || "#888", flexShrink: 0, display: "inline-block" }} />
                  <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: -0.3 }}>{cat}</span>
                  <span style={{ fontSize: 12, color: "#888", marginLeft: "auto", background: "#1e1e1e", padding: "3px 10px", borderRadius: 20 }}>{items.length} items</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 14 }}>
                  {items.map(item => <ItemCard key={item.id} item={item} onClick={setSelectedItem} />)}
                </div>
              </section>
            ))
            : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 14 }}>
              {filtered.map(item => <ItemCard key={item.id} item={item} onClick={setSelectedItem} />)}
            </div>
        }
      </div>
    </div>
  );
}
