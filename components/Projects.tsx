import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section className="section section-white">
      <div className="container">
        <div className="cta-band">
          <p className="eyebrow" style={{ color: "#fff" }}>
            Online Class
          </p>
          <h1 className="cta-title">Expert Instructor Live Classes Here!</h1>
          <a href="/contact" className="btn-secondary" style={{ marginTop: 34, background: "#fff" }}>
            Join Courses <ArrowRight size={22} />
          </a>
        </div>

        <div style={{ marginTop: 64 }}>
          <p className="eyebrow">Latest Projects</p>
          <div className="project-grid" style={{ marginTop: 28 }}>
            {projects.map((project) => (
              <article key={project} className="project-card">
                <p>{project}</p>
                <ArrowRight color="#5b38f5" size={28} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
