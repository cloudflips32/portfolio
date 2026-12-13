"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

type EducationEntry = {
  index: string;
  period: string;
  degree: string;
  short: string;
  institution: string;
  description: string;
  highlights: string[];
  accent: string;
  image?: string;
};

const EDUCATION: EducationEntry[] = [
  {
    index: "01",
    period: "Nov 2024 — May 2027",
    degree: "Bachelor of Applied Science, Information Systems Technology",
    short: "BAS, Information Systems",
    institution: "Florida SouthWestern State College",
    description:
      "Honed my ability to manage projects, analyze systems, develop mobile applications, and manage information systems.",
    highlights: ["Project Management", "C#", "JavaScript", "DSA"],
    accent: "#0B6E4F",
    image: "/coming-soon.jpeg",
  },
  {
    index: "02",
    period: "Aug 2022 — Aug 2026",
    degree: "Associate in Science, Computer Programming and Analysis",
    short: "AS, Computer Programming",
    institution: "Florida SouthWestern State College",
    description:
      "Foundational programming, software design, and database management. Prerequisite for BAS- Information Systems Technology degree program.",
    highlights: ["JavaScript", "SQL", "Software Design", "Databases"],
    accent: "#0B6E4F",
    image: "/deg-AS.jpeg",
  },
  {
    index: "03",
    period: "Aug 2022 — Dec 2025",
    degree: "Certificate, IT Support Specialist",
    short: "IT Support Certificate",
    institution: "Florida SouthWestern State College",
    description:
      "Certifies preparation for entry-level IT roles — help desk, IT support, and IT technician — completed with a 3.26 GPA.",
    highlights: ["IT Support", "Hardware Troubleshooting", "Software Troubleshooting"],
    accent: "#E6AF2E",
    image: "/cert-ITSS.jpeg",
  },
  {
    index: "04",
    period: "Aug 2022 — May 2023",
    degree: "CCC, Computer Programming Specialist",
    short: "CCC, Programming Specialist",
    institution: "Florida SouthWestern State College",
    description:
      "Foundational proficiency in Python, Java, HTML5, CSS3, and C#, alongside systems analysis and design.",
    highlights: ["Python", "Java", "HTML5", "CSS3", "C#", "Systems Analysis"],
    accent: "#E6AF2E",
    image: "/cert-CPS.jpeg",
  },
  {
    index: "05",
    period: "2020 — 2025",
    degree: "Completion-Based Certificate, Computer Programming",
    short: "Self-Directed Learning",
    institution: "YouTube · Codecademy · Anthropic Skilljar · Algoexpert · AWS Skillbuilder",
    description:
      "Programming study through flexible content mediums. Primarily JavaScript tutorials and projects, with hands-on practice implementing auth and databases.",
    highlights: ["JavaScript", "React", "Auth", "Databases", "AWS"],
    accent: "#F5ECCD",
  },
  {
    index: "06",
    period: "2020",
    degree: "Software Engineering — Engineering Flex Program",
    short: "Thinkful",
    institution: "Thinkful",
    description: "Engineering Flex program focused on JavaScript.",
    highlights: ["JavaScript", "HTML", "CSS"],
    accent: "#F5ECCD",
  },
];

const aura = (accent: string) =>
  `0 0 0 1px ${accent}66, 0 0 18px 2px ${accent}59, 0 0 42px 8px ${accent}26`;

function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
      style={{ backgroundColor: "rgba(12,9,16,0.94)", backdropFilter: "blur(8px)" }}
    >
      <button
        onClick={onClose}
        aria-label="Close image"
        className="absolute top-5 right-5 md:top-8 md:right-8 font-mono-label text-xs uppercase tracking-widest transition-colors duration-200"
        style={{ color: "rgba(245,236,205,0.6)" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#E6AF2E")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,236,205,0.6)")}
      >
        Close ✕
      </button>

      <img
        src={src}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-full max-w-full object-contain border"
        style={{ borderColor: "rgba(245,236,205,0.15)" }}
      />
    </div>,
    document.body
  );
}

function EducationCard({ entry, onImageClick }: { entry: EducationEntry; onImageClick?: (src: string) => void }) {
  return (
    <article
      className="border transition-colors duration-300"
      style={{
        borderColor: "rgba(245,236,205,0.08)",
        borderTopWidth: "2px",
        borderTopColor: entry.accent,
      }}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-2.5">
          <div>
            <p
              className="font-mono-label text-xs uppercase tracking-widest mb-1.5"
              style={{ color: "rgba(245,236,205,0.35)" }}
            >
              {entry.period}
            </p>
            <h3
              className="font-display leading-tight"
              style={{ fontSize: "clamp(1.15rem, 2.2vw, 1.75rem)", color: "#F5ECCD" }}
            >
              {entry.degree}
            </h3>
            <p className="font-display text-sm mt-1" style={{ color: entry.accent }}>
              {entry.institution}
            </p>
          </div>
          <span
            className="font-display font-light opacity-10 leading-none shrink-0"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: entry.accent }}
          >
            {entry.index}
          </span>
        </div>

        <p
          className="text-sm leading-relaxed mb-3"
          style={{ color: "rgba(245,236,205,0.55)", maxWidth: "560px" }}
        >
          {entry.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {entry.highlights.map((item) => (
            <span
              key={item}
              className="font-mono-label text-xs px-2 py-0.5 border"
              style={{ color: "rgba(245,236,205,0.45)", borderColor: "rgba(245,236,205,0.1)" }}
            >
              {item}
            </span>
          ))}
        </div>

        {entry.image && (
          <div className="flex justify-end mt-4">
            <button
              type="button"
              onClick={() => onImageClick?.(entry.image!)}
              aria-label={`View ${entry.degree} image full screen`}
              className="cursor-zoom-in transition-shadow duration-300"
              style={{ borderRadius: "2px" }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = aura(entry.accent))}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <img
                src={entry.image}
                alt={`${entry.degree} — ${entry.institution}`}
                className="w-28 border"
                style={{ borderColor: "rgba(245,236,205,0.1)" }}
              />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Education() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const current = EDUCATION[active];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="education"
      className="relative flex items-center overflow-hidden"
      style={{ backgroundColor: "#0C0910", minHeight: "100svh", borderTop: "1px solid rgba(245,236,205,0.06)" }}
    >
      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-12 w-full">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:gap-16 mb-8">
          <div className="mb-6 mt-2 md:mb-0 md:w-64 shrink-0">
            <span className="font-mono-label text-xs uppercase tracking-widest block mb-3" style={{ color: "rgba(245,236,205,0.3)" }}>
              §03
            </span>
            <h2
              className="font-display leading-none"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#F5ECCD" }}
            >
              Education &amp;<br />
              <span style={{ color: "#0B6E4F" }}>Training</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed md:pb-2" style={{ color: "rgba(245,236,205,0.45)", maxWidth: "360px" }}>
            Formal training, focused certificates, and the ongoing practice of building things that work.
          </p>
        </div>

        {/* Mobile: Swiper carousel */}
        <div className="md:hidden">
          <Swiper
            modules={[Pagination]}
            spaceBetween={16}
            slidesPerView={1}
            pagination={{ clickable: true }}
            className="!pb-12"
            style={{ overflow: "visible" }}
          >
            {EDUCATION.map((entry) => (
              <SwiperSlide key={entry.index}>
                <EducationCard entry={entry} onImageClick={setLightbox} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop: sidebar + detail */}
        <div className="hidden md:flex md:items-start gap-8 lg:gap-12">
          {/* Sidebar */}
          <div className="w-52 lg:w-64 shrink-0">
            <ul className="space-y-1">
              {EDUCATION.map((entry, i) => (
                <li key={entry.index}>
                  <button
                    onClick={() => setActive(i)}
                    className="w-full text-left flex items-start gap-3 py-2.5 px-4 transition-all duration-200 border-l-2"
                    style={{
                      borderLeftColor: active === i ? entry.accent : "transparent",
                      backgroundColor: active === i ? "rgba(230,175,46,0.06)" : "transparent",
                    }}
                  >
                    <span
                      className="font-mono-label text-xs mt-0.5 shrink-0"
                      style={{ color: active === i ? entry.accent : "rgba(245,236,205,0.3)" }}
                    >
                      {entry.index}
                    </span>
                    <span className="min-w-0">
                      <span
                        className="font-display text-sm block leading-snug"
                        style={{ color: active === i ? "#F5ECCD" : "rgba(245,236,205,0.45)" }}
                      >
                        {entry.short}
                      </span>
                      <span
                        className="font-mono-label text-xs block mt-0.5"
                        style={{ color: "rgba(245,236,205,0.25)" }}
                      >
                        {entry.period}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Detail panel */}
          <div
            className="flex-1 border transition-all duration-500"
            style={{
              borderColor: "rgba(245,236,205,0.08)",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
            }}
          >
            <div className="h-1 w-full" style={{ backgroundColor: current.accent }} />
            <div className="p-7 lg:p-10">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <p
                    className="font-mono-label text-xs uppercase tracking-widest mb-2"
                    style={{ color: "rgba(245,236,205,0.35)" }}
                  >
                    {current.period}
                  </p>
                  <h3
                    className="font-display leading-tight"
                    style={{ fontSize: "clamp(1.4rem, 2.6vw, 2.4rem)", color: "#F5ECCD" }}
                  >
                    {current.degree}
                  </h3>
                  <p className="font-display text-sm mt-2" style={{ color: current.accent }}>
                    {current.institution}
                  </p>
                </div>
                <span
                  className="font-display font-light opacity-10 leading-none shrink-0"
                  style={{ fontSize: "clamp(3rem, 5vw, 5rem)", color: current.accent }}
                >
                  {current.index}
                </span>
              </div>

              <div className="flex items-center gap-6 lg:gap-8">
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm md:text-base leading-relaxed mb-6"
                    style={{ color: "rgba(245,236,205,0.6)", maxWidth: "540px" }}
                  >
                    {current.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {current.highlights.map((item) => (
                      <span
                        key={item}
                        className="font-mono-label text-xs px-3 py-1 border"
                        style={{ color: "rgba(245,236,205,0.55)", borderColor: "rgba(245,236,205,0.12)" }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {current.image && (
                  <button
                    type="button"
                    onClick={() => setLightbox(current.image!)}
                    aria-label={`View ${current.degree} image full screen`}
                    className="shrink-0 cursor-zoom-in transition-shadow duration-300"
                    style={{ borderRadius: "8px" }}
                    onMouseEnter={(e) => (e.currentTarget.style.boxShadow = aura(current.accent))}
                    onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                  >
                    <img
                      src={current.image}
                      alt={`${current.degree} — ${current.institution}`}
                      className="w-32 lg:w-60 rounded-lg border"
                      style={{ borderColor: "rgba(245,236,205,0.12)" }}
                    />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {lightbox && (
        <Lightbox
          src={lightbox}
          alt={current.degree}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}