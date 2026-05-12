import Image from "next/image";

const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div className="footer-brand">
          <span className="footer-logo">
            <Image
              src="/zubevision-logo.jpeg"
              alt="ZubeVision Tech Academy logo"
              fill
              sizes="230px"
              className="footer-logo-img"
            />
          </span>
          <div>
            <p className="footer-title">ZubeVision Tech Academy</p>
            <p className="footer-text">&copy; {COPYRIGHT_YEAR}. Learn. Build. Deploy.</p>
          </div>
        </div>
        <p className="footer-text">
          Building real-world AI talents for Africa and beyond.
        </p>
      </div>
    </footer>
  );
}
