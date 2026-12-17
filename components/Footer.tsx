import Copy from "./Copy";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {year} Naveen Kumar N</span>
        <span>
          <Copy plain="Platform & DevOps Engineer · Senior Full Stack Developer" themed="Designed & built with intent" />
        </span>
      </div>
    </footer>
  );
}
