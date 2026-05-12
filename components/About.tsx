import Image from "next/image";
import { Check, Play } from "lucide-react";

const features = [
  "Flexible Course Plan",
  "Educator Support",
  "Expert mentors",
  "Project-Based Learning",
];

export default function About() {
  return (
    <section className="section">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-circle-main">
            <Image
              src="/zubevision-logo.jpeg"
              alt="ZubeVision Tech Academy logo"
              width={620}
              height={420}
              style={{ width: "82%", height: "auto" }}
            />
          </div>
          <div className="about-circle-small">
            <span className="play-button">
              <Play size={38} fill="currentColor" />
            </span>
          </div>
        </div>

        <div>
          <p className="eyebrow">About Us</p>
          <h1 className="section-title" style={{ marginTop: 16 }}>
            Learn New Skills To Go Ahead For Your Career
          </h1>
          <p className="about-copy">
            ZubeVision Tech Academy helps learners move from curiosity to
            confidence. You learn how AI products are planned, built, connected
            to APIs, tested, deployed, and improved.
          </p>

          <div className="check-grid">
            {features.map((feature) => (
              <div key={feature} className="check-item">
                <span className="check-icon">
                  <Check size={26} />
                </span>
                {feature}
              </div>
            ))}
          </div>

          <a href="/courses" className="btn-primary" style={{ marginTop: 44 }}>
            Know More
          </a>
        </div>
      </div>
    </section>
  );
}
