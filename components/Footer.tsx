import Copy from "./Copy";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {year} Naveen Kumar N</span>
        <span>
          <Copy plain="Full Stack & DevOps Engineer · AI-Enabled Backend" themed="Designed & built with intent" />
        </span>
      </div>
    </footer>
  );
}
