import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { FACEBOOK_URL } from "@/lib/products";

export default function Order() {
  return (
    <section id="contact" style={{ background: "var(--bg-alt)", padding: "100px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 56 }}>
          <SectionLabel>วิธีการสั่งซื้อ</SectionLabel>
          <h2
            style={{
              fontWeight: 800,
              fontSize: "clamp(32px, 4.5vw, 54px)",
              lineHeight: 1.15,
              marginBottom: 14,
            }}
          >
            สั่งซื้อง่าย<span style={{ color: "var(--gold)" }}> ส่งถึงบ้าน</span>
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "rgba(242,237,228,0.5)",
              maxWidth: 480,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            ติดต่อได้ผ่าน Facebook หรือ LINE สะดวกรวดเร็ว เก็บเงินปลายทาง ส่งทั่วไทย
          </p>
        </Reveal>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 24,
            justifyContent: "center",
          }}
        >
          {/* Facebook */}
          <Reveal
            style={{
              flex: "1 1 300px",
              maxWidth: 460,
              background: "var(--bg-card)",
              borderRadius: 24,
              padding: "42px 38px",
              border: "1px solid rgba(194,143,92,0.1)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                background: "#1877F2",
                borderRadius: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 24px rgba(24,119,242,0.3)",
                flexShrink: 0,
              }}
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="white">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </div>
            <div>
              <h3
                className="font-space"
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "var(--text)",
                  marginBottom: 10,
                }}
              >
                Facebook Page
              </h3>
              <p
                style={{
                  fontSize: 15,
                  color: "rgba(242,237,228,0.52)",
                  lineHeight: 1.7,
                }}
              >
                ส่งข้อความหาเราผ่าน Facebook เพื่อสั่งซื้อ รับคำแนะนำ หรือสอบถามรายละเอียดเพิ่มเติม
              </p>
            </div>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener"
              className="sb-social"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                background: "#1877F2",
                color: "white",
                textDecoration: "none",
                fontSize: 16,
                fontWeight: 700,
                padding: "15px 28px",
                borderRadius: 16,
                width: "100%",
                boxShadow: "0 6px 20px rgba(24,119,242,0.35)",
              }}
            >
              ไปที่ Facebook Page →
            </a>
            <p style={{ fontSize: 12, color: "rgba(242,237,228,0.28)" }}>
              @standardbatchcoffee
            </p>
          </Reveal>

          {/* LINE */}
          <Reveal
            delay={120}
            style={{
              flex: "1 1 300px",
              maxWidth: 460,
              background: "var(--bg-card)",
              borderRadius: 24,
              padding: "42px 38px",
              border: "1px solid rgba(194,143,92,0.1)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                background: "#06C755",
                borderRadius: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 24px rgba(6,199,85,0.25)",
                flexShrink: 0,
              }}
            >
              <span
                className="font-space"
                style={{
                  color: "white",
                  fontSize: 19,
                  fontWeight: 800,
                  letterSpacing: "0.02em",
                }}
              >
                LINE
              </span>
            </div>
            <div>
              <h3
                className="font-space"
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "var(--text)",
                  marginBottom: 10,
                }}
              >
                LINE Official
              </h3>
              <p
                style={{
                  fontSize: 15,
                  color: "rgba(242,237,228,0.52)",
                  lineHeight: 1.7,
                }}
              >
                สแกน QR Code เพื่อเพิ่มเพื่อนใน LINE แล้วสั่งซื้อหรือรับข่าวสาร โปรโมชันได้เลย
              </p>
            </div>
            <div
              style={{
                background: "white",
                borderRadius: 16,
                padding: 14,
                width: 186,
                height: 186,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/uploads/line-official.jpeg"
                alt="LINE QR Code"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <p style={{ fontSize: 12, color: "rgba(242,237,228,0.28)" }}>
              แสกนเพื่อเพิ่มเพื่อนใน LINE
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
