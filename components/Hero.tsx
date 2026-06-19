import { FACEBOOK_URL } from "@/lib/products";

const HERO_PILLS = ["คั่วตามออเดอร์", "เลือกบด/เมล็ดได้", "คุ้มค่า คุ้มราคา"];

const STATS = [
  { title: "คั่วใหม่ทุกสัปดาห์", sub: "ไม่ค้างสต็อก ตรงจากเครื่องคั่ว" },
  { title: "พร้อมจัดส่งทั่วประเทศไทย", sub: "จัดส่งภายใน 1–3 วัน" },
  { title: "เริ่มต้นเพียง ฿xxxx", sub: "คุณภาพระดับคาเฟ่" },
  { title: "เลือกบด/เมล็ด", sub: "ตามวิธีชงของคุณ" },
];

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        background:
          "radial-gradient(ellipse 1000px 700px at 75% 50%, rgba(90,30,10,0.4) 0%, transparent 65%), #0c0906",
        padding: 0,
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 48,
            flexWrap: "wrap",
            minHeight: "calc(100vh - 68px)",
            padding: "64px 0 48px",
          }}
        >
          {/* Text */}
          <div className="anim-fade-up" style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 20,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 28,
                  height: 2,
                  background: "var(--accent-red)",
                  borderRadius: 1,
                  flexShrink: 0,
                }}
              />
              <span
                className="font-space"
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--accent-red)",
                }}
              >
                คั่วใหม่ทุกสัปดาห์
              </span>
            </div>

            <h1
              style={{
                fontWeight: 800,
                fontSize: "clamp(40px, 5.5vw, 70px)",
                lineHeight: 1.12,
                marginBottom: 22,
                letterSpacing: "-0.01em",
              }}
            >
              กาแฟคั่วใหม่
              <br />
              <span style={{ color: "var(--gold)" }}>ในราคาที่จับต้องได้</span>
            </h1>

            <p
              style={{
                fontSize: "clamp(15px, 1.8vw, 17px)",
                color: "rgba(242,237,228,0.65)",
                lineHeight: 1.8,
                marginBottom: 32,
                maxWidth: 460,
              }}
            >
              เมล็ดกาแฟคุณภาพคาเฟ่ คั่วเองทุกสัปดาห์ บดให้ตามวิธีชงของคุณ
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 40,
              }}
            >
              {HERO_PILLS.map((pill) => (
                <span
                  key={pill}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    padding: "8px 16px",
                    borderRadius: 24,
                    fontSize: 14,
                    color: "rgba(242,237,228,0.8)",
                    fontWeight: 500,
                  }}
                >
                  <span style={{ color: "#4ade80", fontWeight: 800 }}>✓</span>
                  {pill}
                </span>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                flexWrap: "wrap",
              }}
            >
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener"
                className="sb-btn-hero"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "var(--accent-red)",
                  color: "white",
                  textDecoration: "none",
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "16px 34px",
                  borderRadius: 32,
                  boxShadow: "0 8px 28px rgba(196,54,42,0.45)",
                }}
              >
                สั่งซื้อเลย →
              </a>
              <a
                href="#products"
                className="sb-btn-ghost"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  color: "rgba(242,237,228,0.55)",
                  textDecoration: "none",
                  fontSize: 15,
                  fontWeight: 500,
                }}
              >
                ดูสินค้า ↓
              </a>
            </div>
          </div>

          {/* Hero image */}
          <div
            className="sb-hero-img anim-fade-up-slow"
            style={{
              flex: "1 1 280px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/uploads/hero-group.png"
              alt="Standard Batch Coffee Bags"
              className="anim-float"
              style={{
                width: "100%",
                maxWidth: 440,
                filter: "drop-shadow(0 24px 72px rgba(0,0,0,0.9))",
              }}
            />
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        style={{
          borderTop: "1px solid rgba(194,143,92,0.1)",
          background: "rgba(255,255,255,0.018)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {STATS.map((stat, i) => (
              <div
                key={stat.title}
                style={{
                  flex: "1 1 180px",
                  padding: "20px 24px",
                  borderRight:
                    i < STATS.length - 1
                      ? "1px solid rgba(194,143,92,0.08)"
                      : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <span
                  className="font-space"
                  style={{ fontSize: 17, fontWeight: 700, color: "var(--gold)" }}
                >
                  {stat.title}
                </span>
                <span style={{ fontSize: 12, color: "rgba(242,237,228,0.38)" }}>
                  {stat.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
