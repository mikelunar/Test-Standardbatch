import { FACEBOOK_URL } from "@/lib/products";

const LINKS = [
  { href: "#home", label: "หน้าหลัก" },
  { href: "#products", label: "สินค้า" },
  { href: "#contact", label: "ติดต่อเรา" },
  { href: FACEBOOK_URL, label: "Facebook", external: true },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg-footer)",
        padding: "52px 0 32px",
        borderTop: "1px solid rgba(194,143,92,0.07)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            marginBottom: 36,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/uploads/logo.jpeg"
              alt="Standard Batch"
              style={{ width: 50, height: 50, borderRadius: "50%", objectFit: "cover" }}
            />
            <div>
              <div
                className="font-space"
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text)",
                }}
              >
                Standard Batch
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "rgba(242,237,228,0.35)",
                  marginTop: 2,
                  letterSpacing: "0.04em",
                }}
              >
                Roasted Coffee Beans
              </div>
            </div>
          </div>

          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
              flexWrap: "wrap",
            }}
          >
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="sb-footer-link"
                {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
                style={{
                  color: "rgba(242,237,228,0.4)",
                  textDecoration: "none",
                  fontSize: 14,
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(194,143,92,0.06)",
            paddingTop: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <p style={{ fontSize: 12, color: "rgba(242,237,228,0.22)" }}>
            © 2025 Standard Batch. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: "rgba(242,237,228,0.22)" }}>
            กาแฟคั่วสด ส่งตรงจากเครื่องคั่ว ทั่วไทย
          </p>
        </div>
      </div>
    </footer>
  );
}
