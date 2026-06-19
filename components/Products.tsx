import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { FACEBOOK_URL } from "@/lib/products";
import type { Product } from "@/lib/types";
import type { CSSProperties } from "react";

function ProductCard({ product, delay }: { product: Product; delay: number }) {
  const accentVars = {
    "--accent": product.accent,
    "--tag-text": product.tagText,
  } as CSSProperties;

  return (
    <Reveal
      delay={delay}
      className="sb-card"
      style={{
        flex: "1 1 calc(50% - 12px)",
        minWidth: 300,
        background: "var(--bg-card)",
        borderRadius: 22,
        overflow: "hidden",
        border: "1px solid rgba(194,143,92,0.08)",
        cursor: "pointer",
        ...accentVars,
      }}
    >
      <div
        style={{
          height: 300,
          background: "#0c0906",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={`${product.number} ${product.name} ${product.roast}`}
          style={{
            height: "100%",
            width: "100%",
            objectFit: "contain",
            padding: 20,
          }}
        />
      </div>

      <div
        style={{
          height: 4,
          background: `linear-gradient(90deg, ${product.accent}, ${product.accentTo})`,
        }}
      />

      <div style={{ padding: 26 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 14,
          }}
        >
          <span
            className="font-space"
            style={{
              background: product.accent,
              color: "white",
              fontSize: 11,
              fontWeight: 700,
              padding: "4px 12px",
              borderRadius: 12,
              letterSpacing: "0.05em",
            }}
          >
            {product.number}
          </span>
          <span
            className="font-space"
            style={{
              fontSize: 11,
              color: "rgba(242,237,228,0.4)",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {product.roast}
          </span>
        </div>

        <h3
          className="font-space"
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: 5,
            lineHeight: 1.2,
          }}
        >
          {product.name}
        </h3>

        <p
          style={{
            fontSize: 13,
            color: "rgba(242,237,228,0.38)",
            marginBottom: 16,
            fontStyle: "italic",
          }}
        >
          &ldquo;{product.tagline}&rdquo;
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 16,
          }}
        >
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="sb-tag"
              style={{
                fontSize: 12,
                padding: "4px 12px",
                borderRadius: 8,
                fontWeight: 500,
                ...accentVars,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <p
          style={{
            fontSize: 14,
            color: "rgba(242,237,228,0.52)",
            lineHeight: 1.7,
            marginBottom: 22,
          }}
        >
          {product.description}
        </p>

        <a
          href={FACEBOOK_URL}
          target="_blank"
          rel="noopener"
          className="sb-card-btn"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 600,
            padding: "11px 22px",
            borderRadius: 12,
            ...accentVars,
          }}
        >
          สั่งซื้อ →
        </a>
      </div>
    </Reveal>
  );
}

export default function Products({ products }: { products: Product[] }) {
  return (
    <section id="products" style={{ background: "var(--bg)", padding: "100px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 56 }}>
          <SectionLabel>สินค้าของเรา</SectionLabel>
          <h2
            style={{
              fontWeight: 800,
              fontSize: "clamp(32px, 4.5vw, 56px)",
              lineHeight: 1.15,
              marginBottom: 16,
            }}
          >
            เลือกรสชาติที่<span style={{ color: "var(--gold)" }}>ใช่ของคุณ</span>
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "rgba(242,237,228,0.5)",
              maxWidth: 520,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            เพราะแก้วโปรดของแต่ละคนไม่เหมือนกัน
            เราพิถีพิถันรังสรรค์โปรไฟล์การคั่วเพื่อตอบโจทย์ทุกความชอบ
          </p>
        </Reveal>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
          {products.map((product, i) => (
            <ProductCard
              key={`${product.number}-${product.name}`}
              product={product}
              delay={i % 2 === 0 ? 0 : 120}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
