import React, { useState, useRef } from 'react';

// =========================================================================
// 👇 PASTE YOUR GOOGLE DRIVE LINK BELOW 👇
// =========================================================================
const GOOGLE_DRIVE_LINK = "https://drive.google.com/drive/folders/YOUR_FOLDER_ID_HERE";

export default function App() {
  const [tilt, setTilt] = useState({ rotateX: 4, rotateY: -12 });
  const [isHovered, setIsHovered] = useState(false);
  const bookContainerRef = useRef(null);

  const handleOpenDrive = () => {
    window.open(GOOGLE_DRIVE_LINK, '_blank', 'noopener,noreferrer');
  };

  const handleMouseMove = (e) => {
    if (!bookContainerRef.current) return;
    const rect = bookContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 18 - 8;
    const rotateX = -((y - centerY) / centerY) * 14 + 3;
    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 4, rotateY: -12 });
  };

  return (
    <div style={styles.page}>
      <div style={styles.glow} />

      <main style={styles.container}>
        {/* 3D Interactive Book */}
        <div
          ref={bookContainerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          onClick={handleOpenDrive}
          title="Click to open 5 Sem IT 2026-27 Notes"
          style={styles.bookScene}
        >
          <div
            style={{
              ...styles.bookWrapper,
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) ${
                isHovered ? 'translateY(-10px) scale(1.03)' : 'translateY(0) scale(1)'
              }`,
            }}
          >
            {/* Back Cover */}
            <div style={styles.backCover} />

            {/* Book Spine */}
            <div style={styles.spine}>
              <span style={styles.spineTop}>IT</span>
              <span style={styles.spineText}>5 SEM IT • 2026-27</span>
              <span style={styles.spineBottom}>NOTES</span>
            </div>

            {/* Paper Pages Block */}
            <div style={styles.pagesBlock}>
              <div style={styles.insidePage}>
                <p style={styles.insideSub}>ACADEMIC ARCHIVE</p>
                <h2 style={styles.insideTitle}>5 Sem IT</h2>
                <p style={styles.insideYear}>Session 2026-27</p>
                <div style={styles.divider} />
                <p style={styles.insideHint}>Click to open notes folder →</p>
              </div>
            </div>

            {/* Right Page Edge */}
            <div style={styles.rightPageEdge} />

            {/* Animated Front Hardcover */}
            <div
              style={{
                ...styles.frontCover,
                transform: isHovered ? 'rotateY(-36deg)' : 'rotateY(0deg)',
              }}
            >
              <div style={styles.outerFrame}>
                <div style={styles.innerFrame}>
                  <span style={styles.badge}>B.TECH • INFORMATION TECHNOLOGY</span>

                  <div style={styles.centerBlock}>
                    <h1 style={styles.mainHeading}>5 Sem IT</h1>
                    <div style={styles.goldLine} />
                    <div style={styles.yearPill}>2026-27</div>
                  </div>

                  <span style={styles.footerLabel}>COMPLETE STUDY NOTES</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Single "Click Here" Button */}
        <button onClick={handleOpenDrive} style={styles.ctaButton}>
          Click Here
        </button>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#0f172a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    position: 'relative',
    overflow: 'hidden',
    padding: '20px',
  },
  glow: {
    position: 'absolute',
    width: '480px',
    height: '480px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(15,23,42,0) 70%)',
    pointerEvents: 'none',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '44px',
    zIndex: 1,
  },
  bookScene: {
    perspective: '1600px',
    cursor: 'pointer',
    padding: '10px',
  },
  bookWrapper: {
    position: 'relative',
    width: '320px',
    height: '440px',
    transformStyle: 'preserve-3d',
    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
  },
  backCover: {
    position: 'absolute',
    inset: 0,
    borderRadius: '6px 18px 18px 6px',
    background: 'linear-gradient(145deg, #090d16, #1e293b)',
    transform: 'translateZ(-24px)',
    boxShadow: '20px 30px 55px rgba(0, 0, 0, 0.75)',
  },
  spine: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '48px',
    height: '100%',
    background: 'linear-gradient(90deg, #090d16 0%, #1e293b 50%, #0f172a 100%)',
    transformOrigin: 'left center',
    transform: 'rotateY(-90deg) translateX(-24px)',
    borderRadius: '6px 0 0 6px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '24px 0',
    borderLeft: '1px solid rgba(255,255,255,0.1)',
    borderRight: '1px solid rgba(0,0,0,0.6)',
  },
  spineTop: {
    fontSize: '10px',
    fontWeight: '700',
    color: '#fbbf24',
    letterSpacing: '2px',
  },
  spineText: {
    writingMode: 'vertical-rl',
    transform: 'rotate(180deg)',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '3px',
    color: '#e2e8f0',
  },
  spineBottom: {
    fontSize: '9px',
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: '1.5px',
  },
  pagesBlock: {
    position: 'absolute',
    top: '10px',
    bottom: '10px',
    left: '6px',
    right: '10px',
    borderRadius: '4px 14px 14px 4px',
    background: 'linear-gradient(to right, #cbd5e1 0%, #f8fafc 12%, #ffffff 100%)',
    transform: 'translateZ(-2px)',
    boxShadow: 'inset 8px 0 16px rgba(0,0,0,0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
  },
  insidePage: {
    textAlign: 'center',
    color: '#1e293b',
  },
  insideSub: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '2.5px',
    color: '#64748b',
    marginBottom: '8px',
  },
  insideTitle: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#0f172a',
    margin: '0 0 4px 0',
  },
  insideYear: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#2563eb',
    margin: 0,
  },
  divider: {
    width: '48px',
    height: '2px',
    backgroundColor: '#cbd5e1',
    margin: '16px auto',
  },
  insideHint: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#475569',
  },
  rightPageEdge: {
    position: 'absolute',
    top: '12px',
    bottom: '12px',
    right: '10px',
    width: '44px',
    transformOrigin: 'right center',
    transform: 'rotateY(90deg) translateX(22px)',
    background:
      'repeating-linear-gradient(to right, #f8fafc 0px, #f8fafc 2px, #cbd5e1 2px, #cbd5e1 4px)',
    borderRadius: '0 4px 4px 0',
  },
  frontCover: {
    position: 'absolute',
    inset: 0,
    borderRadius: '6px 18px 18px 6px',
    transformOrigin: 'left center',
    transformStyle: 'preserve-3d',
    transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 55%, #172554 100%)',
    border: '1px solid rgba(251, 191, 36, 0.35)',
    boxShadow: 'inset 6px 0 14px rgba(0,0,0,0.45), 10px 16px 32px rgba(0,0,0,0.55)',
    padding: '18px',
    display: 'flex',
  },
  outerFrame: {
    flex: 1,
    border: '2px solid rgba(251, 191, 36, 0.5)',
    borderRadius: '4px 14px 14px 4px',
    padding: '6px',
    display: 'flex',
  },
  innerFrame: {
    flex: 1,
    border: '1px solid rgba(251, 191, 36, 0.25)',
    borderRadius: '2px 10px 10px 2px',
    padding: '24px 18px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    textAlign: 'center',
  },
  badge: {
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '2px',
    color: '#fbbf24',
  },
  centerBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '14px',
  },
  mainHeading: {
    fontSize: '44px',
    fontWeight: '900',
    margin: 0,
    letterSpacing: '-0.5px',
    background: 'linear-gradient(180deg, #fef08a 0%, #f59e0b 55%, #b45309 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  goldLine: {
    width: '90px',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #fbbf24, transparent)',
  },
  yearPill: {
    padding: '6px 22px',
    borderRadius: '999px',
    border: '1px solid rgba(56, 189, 248, 0.45)',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    color: '#7dd3fc',
    fontSize: '20px',
    fontWeight: '800',
    letterSpacing: '2px',
  },
  footerLabel: {
    fontSize: '11px',
    fontWeight: '600',
    letterSpacing: '2.5px',
    color: '#cbd5e1',
  },
  ctaButton: {
    padding: '15px 46px',
    fontSize: '18px',
    fontWeight: '700',
    letterSpacing: '0.5px',
    color: '#0f172a',
    background: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
    border: 'none',
    borderRadius: '14px',
    cursor: 'pointer',
    boxShadow: '0 10px 28px rgba(56, 189, 248, 0.35)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
};