"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";

const GALLERY_ITEMS = [
  {
    src: "/gallery-roasting.jpg",
    caption: "คั่วสดทุกสัปดาห์",
    desc: "โรงคั่วขนาดเล็ก ดูแลทุกแบทช์ด้วยมือ",
    span: "tall", // 2 rows
    delay: 0,
  },
  {
    src: "/barista.png",
    caption: "Medium Dark Roast",
    desc: "ทุกแก้วคือประสบการณ์ใหม่",
    span: "normal",
    delay: 200,
  },
  {
    src: "/gallery-brewing.jpg",
    caption: "ศิลปะการชง",
    desc: "Pour-over ที่ต้องการความใส่ใจ",
    span: "normal",
    delay: 160,
  },
  {
    src: "/gallery-farm.jpg",
    caption: "แหล่งปลูกพรีเมียม",
    desc: "ตรงจากไร่กาแฟบนดอยสูง",
    span: "wide", // 2 cols
    delay: 100,
  },
  {
    src: "/package-standardBatch.png",
    caption: "แพ็กเกจจิ้งพรีเมียม",
    desc: "บรรจุสดใส่ถุง พร้อมส่งถึงบ้าน",
    span: "normal",
    delay: 280,
  },
  {
    src: "/MediumDark.png",
    caption: "รสชาติที่ใช่",
    desc: "ทุกแก้วคือประสบการณ์ใหม่",
    span: "normal",
    delay: 200,
  },
  {
    src: "/bewwing.png",
    caption: "รสชาติที่ใช่",
    desc: "ทุกแก้วคือประสบการณ์ใหม่",
    span: "normal",
    delay: 200,
  },
  {
    src: "/MediumLight.png",
    caption: "รสชาติที่ใช่",
    desc: "ทุกแก้วคือประสบการณ์ใหม่",
    span: "normal",
    delay: 200,
  },
  {
    src: "/gallery-beans.jpg",
    caption: "เมล็ดคัดพิเศษ",
    desc: "คัดจากแหล่งปลูกที่ไว้ใจได้",
    span: "normal",
    delay: 80,
  },
  {
    src: "/Medium.png",
    caption: "รสชาติที่ใช่",
    desc: "ทุกแก้วคือประสบการณ์ใหม่",
    span: "normal",
    delay: 200,
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<null | (typeof GALLERY_ITEMS)[0]>(null);

  return (
    <>
      <section id="gallery" style={{ background: "var(--bg)", padding: "100px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          {/* Header */}
          <Reveal style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionLabel>แกลอรี่</SectionLabel>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(34px, 5vw, 60px)",
                lineHeight: 1.13,
                letterSpacing: "-0.01em",
              }}
            >
              ทุกขั้นตอน
              <span style={{ color: "var(--gold)" }}> คือความใส่ใจ</span>
            </h2>
            <p
              style={{
                marginTop: 18,
                fontSize: 17,
                color: "rgba(242,237,228,0.5)",
                lineHeight: 1.8,
                maxWidth: 520,
                margin: "18px auto 0",
              }}
            >
              จากไร่กาแฟบนดอย สู่โรงคั่ว จนถึงมือคุณ — ทุกภาพคือส่วนหนึ่งของ Standard Batch
            </p>
          </Reveal>

          {/* Masonry Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gridAutoRows: "260px",
              gap: 14,
            }}
          >
            {GALLERY_ITEMS.map((item, i) => (
              <Reveal
                key={i}
                delay={item.delay}
                className="sb-gallery-item"
                style={{
                  gridColumn: item.span === "wide" ? "span 2" : "span 1",
                  gridRow: item.span === "tall" ? "span 2" : "span 1",
                  position: "relative",
                  borderRadius: 18,
                  overflow: "hidden",
                  cursor: "pointer",
                  border: "1px solid rgba(200,152,106,0.08)",
                }}
              // @ts-ignore — onClick on Reveal div is fine
              >
                <div
                  onClick={() => setLightbox(item)}
                  style={{ width: "100%", height: "100%", position: "relative" }}
                >
                  {/* Image */}
                  <img
                    src={item.src}
                    alt={item.caption}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.5s ease",
                    }}
                    className="sb-gallery-img"
                  />

                  {/* Overlay */}
                  <div
                    className="sb-gallery-overlay"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(12,9,6,0.85) 0%, rgba(12,9,6,0.1) 55%, transparent 100%)",
                      opacity: 0,
                      transition: "opacity 0.35s ease",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      padding: 24,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: "var(--gold)",
                        marginBottom: 6,
                      }}
                    >
                      {item.caption}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: "rgba(242,237,228,0.75)",
                        lineHeight: 1.6,
                      }}
                    >
                      {item.desc}
                    </div>
                  </div>

                  {/* Corner icon */}
                  <div
                    className="sb-gallery-icon"
                    style={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: "rgba(200,152,106,0.15)",
                      border: "1px solid rgba(200,152,106,0.3)",
                      backdropFilter: "blur(6px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: 0,
                      transition: "opacity 0.35s ease, transform 0.35s ease",
                      transform: "scale(0.8)",
                      fontSize: 13,
                    }}
                  >
                    ⛶
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(12,9,6,0.92)",
            backdropFilter: "blur(14px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            animation: "fadeInUp 0.3s ease both",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: 860,
              width: "100%",
              borderRadius: 22,
              overflow: "hidden",
              border: "1px solid rgba(200,152,106,0.2)",
              boxShadow: "0 40px 120px rgba(0,0,0,0.9)",
            }}
          >
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              style={{ width: "100%", display: "block", maxHeight: "75vh", objectFit: "cover" }}
            />
            <div
              style={{
                background: "var(--bg-card)",
                padding: "20px 28px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ color: "var(--gold)", fontWeight: 700, fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  {lightbox.caption}
                </div>
                <div style={{ color: "rgba(242,237,228,0.6)", fontSize: 14, marginTop: 4 }}>
                  {lightbox.desc}
                </div>
              </div>
              <button
                onClick={() => setLightbox(null)}
                style={{
                  background: "rgba(200,152,106,0.12)",
                  border: "1px solid rgba(200,152,106,0.25)",
                  color: "var(--gold)",
                  borderRadius: 10,
                  padding: "8px 18px",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 600,
                  transition: "background 0.2s",
                }}
              >
                ✕ ปิด
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
