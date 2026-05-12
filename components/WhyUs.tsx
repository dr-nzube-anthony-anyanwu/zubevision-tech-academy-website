"use client";

import { highlights } from "@/lib/data";

const colors = ["gold", "blue", "pink", "indigo"];

export default function WhyUs() {
  return (
    <section className="feature-wrap">
      <div className="container feature-card">
        <div className="feature-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="feature-item">
                <div className={`feature-icon ${colors[index % colors.length]}`}>
                  <Icon size={42} />
                </div>
                <h2 className="feature-title">{item.title}</h2>
                <p className="feature-text">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
