// src/components/layout/Footer.jsx

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <p style={styles.copyright}>
          © 2025 Curate. Made with curiosity and too much caffeine.
        </p>
        <div style={styles.links}>
          <a href="#" style={styles.link}>About</a>
          <span style={styles.divider}>·</span>
          <a href="#" style={styles.link}>Privacy</a>
          <span style={styles.divider}>·</span>
          <a href="#" style={styles.link}>Terms</a>
          <span style={styles.divider}>·</span>
          <a href="https://github.com" style={styles.link} target="_blank" rel="noopener">
            GitHub
          </a>
        </div>
      </div>

      {/* 이 한 줄만 추가하면 호버 끝! */}
      <style jsx>{`
        footer a:hover {
          color: #e0d0ff !important;
          text-shadow: 0 0 12px rgba(183, 107, 255, 0.6);
          transition: all 0.3s ease;
        }
      `}</style>
    </footer>
  );
}

const styles = {
  footer: {
    padding: "60px 20px 40px",
    borderTop: "1px solid rgba(139, 92, 246, 0.25)",
    background: "linear-gradient(to top, rgba(26, 16, 53, 0.95), transparent)",
    backdropFilter: "blur(14px)",
    textAlign: "center",
    marginTop: "80px",
  },
  container: { maxWidth: 1000, margin: "0 auto" },
  copyright: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.5)",
    marginBottom: "16px",
    letterSpacing: "0.5px",
  },
  links: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    fontSize: "14px",
  },
  link: {
    color: "rgba(183, 107, 255, 0.9)",
    textDecoration: "none",
  },
  divider: { color: "rgba(255,255,255,0.3)", fontSize: "12px" },
};