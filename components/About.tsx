import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";

const FEATURES = [
  {
    icon: "☕",
    title: "คั่วใหม่ทุกสัปดาห์",
    body: "คั่วตามออเดอร์ ส่งตรงจากเครื่องคั่ว ไม่ค้างสต็อก",
    delay: 0,
  },
  {
    icon: "📦",
    title: "ส่งฟรีเมื่อครบ ฿600",
    body: "จัดส่งทั่วไทย 1–3 วัน เก็บเงินปลายทางได้",
    delay: 80,
  },
  {
    icon: "✨",
    title: "ราคาเริ่ม ฿139",
    body: "คุณภาพระดับคาเฟ่ ในราคาที่จับต้องได้",
    delay: 160,
  },
  {
    icon: "⚙️",
    title: "เลือกบด/เมล็ดได้",
    body: "บดให้ตามวิธีชงของคุณ หรือรับเป็นเมล็ด",
    delay: 240,
  },
];

export default function About() {
  return (
    <section id="about" style={{ background: "var(--bg-alt)", padding: "100px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 52 }}>
          <SectionLabel>เรื่องของเรา</SectionLabel>
          <h2
            style={{
              fontWeight: 800,
              fontSize: "clamp(36px, 5vw, 62px)",
              lineHeight: 1.13,
              letterSpacing: "-0.01em",
            }}
          >
            กาแฟดี<span style={{ color: "var(--gold)" }}> ไม่จำเป็น</span>
            <br />
            ต้องแพง
          </h2>
        </Reveal>

        <Reveal
          delay={120}
          style={{ maxWidth: 680, margin: "0 auto 60px", textAlign: "center" }}
        >
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.9,
              color: "rgba(242,237,228,0.65)",
              marginBottom: 18,
            }}
          >
            Standard Batch เริ่มจากโรงคั่วเล็ก ๆ ของคนในชุมชน เราคั่วกาแฟเองทุกสัปดาห์
            คัดเมล็ดคุณภาพจากแหล่งปลูกที่ไว้ใจได้ แล้วตั้งราคาให้ทุกคนเข้าถึงได้จริง
          </p>
          <p style={{ fontSize: 17, lineHeight: 1.9, color: "rgba(242,237,228,0.65)" }}>
            ทุกถุงคั่วตามออเดอร์ บดให้ตามวิธีชงของคุณ
            เพราะเราอยากให้กาแฟแก้วโปรดอยู่ใกล้บ้านและคุ้มค่าที่สุด
          </p>
        </Reveal>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
          {FEATURES.map((f) => (
            <Reveal
              key={f.title}
              delay={f.delay}
              className="sb-feature"
              style={{
                flex: "1 1 220px",
                background: "var(--bg-card)",
                border: "1px solid rgba(194,143,92,0.1)",
                borderRadius: 18,
                padding: "28px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ fontSize: 30, lineHeight: 1 }}>{f.icon}</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "var(--text)" }}>
                {f.title}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "rgba(242,237,228,0.5)",
                  lineHeight: 1.65,
                }}
              >
                {f.body}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100} style={{ textAlign: "center", marginTop: 60 }}>
          <p
            style={{
              fontSize: "clamp(18px, 2.5vw, 28px)",
              color: "rgba(242,237,228,0.28)",
              fontWeight: 300,
              letterSpacing: "0.04em",
              fontStyle: "italic",
            }}
          >
            ค้นหารสชาติที่ใช่ของคุณ..
          </p>
        </Reveal>
      </div>
    </section>
  );
}
