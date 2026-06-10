/**
 * styles.js — Professional dark-slate design
 *
 * Palette
 * bg-base    #0c0f14   main background
 * bg-surface #13181f   card / nav surface
 * bg-raised  #1a2130   lifted element
 * border     #222b38   default border
 * border-hi  #2c3a4e   hover / emphasis border
 * accent     #4f8ef7   primary blue (calm, corporate)
 * accent-dim #0d2040   accent tint for badges
 * text-hi    #eaf0fb   headings
 * text-body  #8fa3bc   body copy
 * text-muted #4e6278   hints / labels
 * green      #3ecf8e   success / GPA pill
 * warm       #c07c50   project stack tags
 */

const styles = {
  root: {
    fontFamily: "'Inter', 'DM Sans', sans-serif",
    background: "#0c0f14",
    color: "#eaf0fb",
    minHeight: "100vh",
    overflowX: "hidden",
    position: "relative",
  },

  bgPattern: {
    position: "fixed",
    inset: 0,
    background:
      "radial-gradient(ellipse 80% 50% at 50% -10%, #1b2d5015 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },

  // ── NAV ──────────────────────────────────────────────────────
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 48px",
    height: "60px",
    transition: "background 0.25s, border-color 0.25s",
    borderBottom: "1px solid transparent",
  },
  navScrolled: {
    background: "rgba(12, 15, 20, 0.92)",
    backdropFilter: "blur(20px)",
    borderBottomColor: "#222b38",
  },
  navLogo: {
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    fontSize: "18px",
    letterSpacing: "0.4px",
    color: "#eaf0fb",
    cursor: "pointer",
  },
  navLinks: { display: "flex", alignItems: "center", gap: "2px" },
  navBtn: {
    background: "none",
    border: "none",
    color: "#8fa3bc",
    fontFamily: "'Inter', sans-serif",
    fontSize: "13px",
    fontWeight: 500,
    padding: "6px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "color 0.15s, background 0.15s",
    letterSpacing: "0.1px",
  },
  navBtnActive: {
    color: "#eaf0fb",
    background: "#1a2130",
  },
  navResume: {
    background: "#4f8ef7",
    border: "none",
    color: "#fff",
    fontFamily: "'Inter', sans-serif",
    fontSize: "13px",
    fontWeight: 600,
    padding: "7px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    marginLeft: "12px",
    letterSpacing: "0.1px",
    transition: "opacity 0.15s",
  },
  hamburger: {
    display: "none",
    background: "none",
    border: "none",
    color: "#eaf0fb",
    fontSize: "20px",
    cursor: "pointer",
  },
  mobileMenu: {
    position: "fixed",
    top: "60px",
    left: 0,
    right: 0,
    background: "#13181f",
    zIndex: 99,
    display: "flex",
    flexDirection: "column",
    padding: "12px 24px 20px",
    gap: "2px",
    borderBottom: "1px solid #222b38",
  },
  mobileBtn: {
    background: "none",
    border: "none",
    color: "#8fa3bc",
    fontFamily: "'Inter', sans-serif",
    fontSize: "15px",
    padding: "12px 8px",
    textAlign: "left",
    cursor: "pointer",
    borderRadius: "6px",
  },

  // ── HERO ─────────────────────────────────────────────────────
  hero: {
    position: "relative",
    zIndex: 1,
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    padding: "120px 48px 80px",
    maxWidth: "1160px",
    margin: "0 auto",
    gap: "80px",
  },
  heroInner: { flex: 1, maxWidth: "620px" },
  heroBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "#0d2040",
    border: "1px solid #1e3a6e",
    color: "#7ab3f8",
    borderRadius: "4px",
    padding: "5px 14px",
    fontSize: "12px",
    fontWeight: 500,
    letterSpacing: "0.4px",
    marginBottom: "28px",
    animation: "fadeUp 0.6s ease forwards",
  },
  heroName: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "clamp(36px, 6vw, 64px)",
    fontWeight: 700,
    lineHeight: 1.08,
    letterSpacing: "-1.5px",
    marginBottom: "16px",
    color: "#eaf0fb",
  },
  heroTitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "clamp(16px, 2.2vw, 20px)",
    fontWeight: 500,
    color: "#4f8ef7",
    marginBottom: "10px",
    animation: "fadeUp 0.6s ease 0.35s forwards",
    opacity: 0,
    letterSpacing: "0.1px",
  },
  heroSub: {
    fontSize: "11px",
    color: "#4e6278",
    marginBottom: "24px",
    animation: "fadeUp 0.6s ease 0.45s forwards",
    opacity: 0,
    letterSpacing: "1px",
    textTransform: "uppercase",
    fontWeight: 500,
  },
  heroObj: {
    fontSize: "15px",
    lineHeight: 1.85,
    color: "#8fa3bc",
    marginBottom: "40px",
    animation: "fadeUp 0.6s ease 0.55s forwards",
    opacity: 0,
  },
  heroCTAs: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "48px",
    animation: "fadeUp 0.6s ease 0.65s forwards",
    opacity: 0,
  },
  ctaPrimary: {
    background: "#4f8ef7",
    color: "#fff",
    border: "none",
    borderRadius: "7px",
    padding: "13px 26px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    letterSpacing: "0.1px",
    transition: "opacity 0.15s",
  },
  ctaSecondary: {
    background: "transparent",
    color: "#eaf0fb",
    border: "1px solid #222b38",
    borderRadius: "7px",
    padding: "13px 26px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    letterSpacing: "0.1px",
    transition: "border-color 0.15s, background 0.15s",
  },
  ctaDownload: {
    background: "transparent",
    color: "#8fa3bc",
    border: "1px solid #222b38",
    borderRadius: "7px",
    padding: "13px 20px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    transition: "border-color 0.15s",
  },
  heroSocials: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    animation: "fadeUp 0.6s ease 0.8s forwards",
    opacity: 0,
  },
  socialChip: {
    display: "flex",
    flexDirection: "column",
    background: "#13181f",
    border: "1px solid #222b38",
    borderRadius: "6px",
    padding: "8px 14px",
  },
  socialLabel: {
    fontSize: "10px",
    color: "#4e6278",
    textTransform: "uppercase",
    letterSpacing: "1px",
    fontWeight: 600,
  },
  socialVal: { fontSize: "11px", color: "#8fa3bc", marginTop: "3px" },

  // ── TECH TILE GRID ───────────────────────────────────────────
  heroGfx: {
    flex: "0 0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  hexGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 110px)",
    gap: "10px",
  },
  hex: {
    width: "110px",
    height: "110px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.3px",
    color: "#8fa3bc",
    border: "1px solid #222b38",
    animation: "float 4s ease-in-out infinite",
    background: "#13181f",
  },

  // ── SHARED SECTION ───────────────────────────────────────────
  section: {
    position: "relative",
    zIndex: 1,
    padding: "96px 48px",
    maxWidth: "1160px",
    margin: "0 auto",
  },
  sectionTitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "clamp(24px, 3.5vw, 36px)",
    fontWeight: 700,
    marginBottom: "6px",
    color: "#eaf0fb",
    letterSpacing: "-0.5px",
  },
  sectionSub: {
    fontSize: "13px",
    color: "#4e6278",
    marginBottom: "52px",
    letterSpacing: "0.2px",
    fontWeight: 500,
    textTransform: "uppercase",
  },

  // ── SKILLS ───────────────────────────────────────────────────
  skillsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "16px",
  },
  skillCard: {
    background: "#13181f",
    border: "1px solid #222b38",
    borderRadius: "10px",
    padding: "24px",
    transition: "border-color 0.2s",
  },
  skillCat: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "11px",
    fontWeight: 600,
    color: "#4f8ef7",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    marginBottom: "16px",
  },
  skillTags: { display: "flex", flexWrap: "wrap", gap: "7px" },
  skillTag: {
    background: "#1a2130",
    border: "1px solid #2c3a4e",
    color: "#8fa3bc",
    borderRadius: "5px",
    padding: "5px 12px",
    fontSize: "12px",
    fontWeight: 500,
  },

  // ── PROJECTS ─────────────────────────────────────────────────
  projGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
    gap: "20px",
  },
  projCard: {
    background: "#13181f",
    border: "1px solid #222b38",
    borderRadius: "12px",
    padding: "28px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    transition: "border-color 0.2s",
  },
  projEmoji: { fontSize: "26px" },
  projMeta: { display: "flex", flexDirection: "column", gap: "4px" },
  projSubtitle: {
    fontSize: "10px",
    fontWeight: 600,
    color: "#4f8ef7",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
  },
  projTitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "17px",
    fontWeight: 600,
    color: "#eaf0fb",
    letterSpacing: "-0.2px",
  },
  projDesc: { fontSize: "13px", color: "#8fa3bc", lineHeight: 1.8 },
  projStack: { display: "flex", flexWrap: "wrap", gap: "6px" },
  projTag: {
    background: "#1f1510",
    border: "1px solid #3a2210",
    color: "#c07c50",
    borderRadius: "4px",
    padding: "4px 10px",
    fontSize: "11px",
    fontWeight: 500,
  },
  projLink: {
    color: "#4f8ef7",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: 600,
    marginTop: "auto",
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    letterSpacing: "0.1px",
  },

  // ── EDUCATION ────────────────────────────────────────────────
  eduGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
    gap: "20px",
  },
  eduCard: {
    background: "#13181f",
    border: "1px solid #222b38",
    borderRadius: "12px",
    padding: "28px",
    display: "flex",
    alignItems: "flex-start",
    gap: "18px",
  },
  eduIcon: { fontSize: "30px", flexShrink: 0 },
  eduDegree: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "16px",
    fontWeight: 600,
    color: "#eaf0fb",
    marginBottom: "5px",
    letterSpacing: "-0.2px",
  },
  eduUni: {
    fontSize: "13px",
    color: "#4f8ef7",
    marginBottom: "14px",
    fontWeight: 500,
  },
  eduRow: { display: "flex", gap: "10px", flexWrap: "wrap" },
  eduYear: {
    background: "#1a2130",
    color: "#8fa3bc",
    borderRadius: "4px",
    padding: "4px 10px",
    fontSize: "11px",
    fontWeight: 500,
  },
  eduGpa: {
    background: "#0d2318",
    color: "#3ecf8e",
    borderRadius: "4px",
    padding: "4px 10px",
    fontSize: "11px",
    fontWeight: 600,
  },
  certsCard: {
    background: "#13181f",
    border: "1px solid #222b38",
    borderRadius: "12px",
    padding: "28px",
  },
  certHeader: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "13px",
    fontWeight: 600,
    color: "#4e6278",
    marginBottom: "18px",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },
  certList: { listStyle: "none" },
  certItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "13px",
    color: "#8fa3bc",
    padding: "11px 0",
    borderBottom: "1px solid #1a2130",
    lineHeight: 1.5,
  },
  certDot: { color: "#4f8ef7", fontSize: "7px", flexShrink: 0 },

  // ── CONTACT ──────────────────────────────────────────────────
  contactSection: {
    maxWidth: "100%",
    background: "#0c0f14",
    padding: "96px 48px",
    borderTop: "1px solid #222b38",
    textAlign: "center",
  },
  contactGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "14px",
    margin: "48px auto 64px",
    maxWidth: "860px",
  },
  contactCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "5px",
    background: "#13181f",
    border: "1px solid #222b38",
    borderRadius: "10px",
    padding: "22px 28px",
    textDecoration: "none",
    transition: "border-color 0.15s",
    minWidth: "170px",
  },
  contactIcon: { fontSize: "22px", marginBottom: "4px" },
  contactLabel: {
    fontSize: "10px",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    color: "#4f8ef7",
  },
  contactVal: {
    fontSize: "11px",
    color: "#4e6278",
    wordBreak: "break-all",
    textAlign: "center",
    marginTop: "2px",
  },
  downloadBig: {
    background: "#4f8ef7",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "14px 36px",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    marginBottom: "40px",
    letterSpacing: "0.1px",
    transition: "opacity 0.15s",
  },
  footerNote: {
    fontSize: "11px",
    color: "#2a3a4e",
    marginTop: "20px",
    letterSpacing: "0.3px",
  },

  // ── HOVERS & KEYFRAMES GLOBAL STYLES (Document Injection) ──
  // Note: Standard inline styles do not support hover/media selectors natively.
  // Reference these names inside your dynamic event handlers or inject raw CSS below.
  stylesElement: `
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }
    .hover-navBtn:hover { color: #eaf0fb !important; background: #13181f !important; }
    .hover-resume:hover { opacity: 0.85 !important; }
    .hover-card:hover { border-color: #2c3a4e !important; }
    .hover-ctaSecondary:hover { border-color: #2c3a4e !important; background: #13181f !important; }
    .hover-download:hover { border-color: #2c3a4e !important; color: #eaf0fb !important; }
    
    @media (max-width: 900px) {
      .hero-layout { flex-direction: column !important; text-align: center !important; gap: 48px !important; padding-top: 100px !important; }
      .hero-inner { max-width: 100% !important; }
      .hero-ctas { justify-content: center !important; }
      .hero-socials { justify-content: center !important; }
      .nav-links-desktop { display: none !important; }
      .hamburger-btn { display: block !important; }
    }
    @media (max-width: 48px) {
      .section-layout { padding: 64px 24px !important; }
      .nav-layout { padding: 0 24px !important; }
    }
  `,
};

export default styles;