import { FACEBOOK_URL } from "@/lib/products";

export default function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "rgba(12,9,6,0.94)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(194,143,92,0.12)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <a
          href="#home"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/uploads/logo.jpeg"
            alt="Standard Batch"
            style={{ width: 42, height: 42, borderRadius: "50%", objectFit: "cover" }}
          />
          <span
            className="sb-brand-name font-space"
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--text)",
            }}
          >
            Standard Batch
          </span>
        </a>

        <nav
          className="sb-nav-links"
          style={{ display: "flex", alignItems: "center", gap: 28 }}
        >
          {[
            { href: "#home", label: "หน้าหลัก" },
            { href: "#products", label: "สินค้า" },
            { href: "#contact", label: "ติดต่อเรา" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="sb-nav-link"
              style={{
                color: "rgba(242,237,228,0.6)",
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 500,
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={FACEBOOK_URL}
          target="_blank"
          rel="noopener"
          className="sb-btn-primary"
          style={{
            flexShrink: 0,
            background: "var(--accent-red)",
            color: "#fff",
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 700,
            padding: "9px 22px",
            borderRadius: 24,
            whiteSpace: "nowrap",
            boxShadow: "0 4px 16px rgba(196,54,42,0.35)",
          }}
        >
          สั่งซื้อเลย
        </a>
      </div>
    </header>
  );
}
