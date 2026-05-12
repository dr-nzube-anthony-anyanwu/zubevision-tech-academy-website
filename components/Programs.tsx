"use client";

import { ArrowRight, Clock, Star } from "lucide-react";
import { programs } from "@/lib/data";

const filters = ["All", "AI Engineering", "Data Science", "Analytics", "Automation"];

export default function Programs() {
  return (
    <section className="section section-white">
      <div className="container">
        <div className="course-top">
          <h1 className="section-title">ZubeVision Courses</h1>
          <div className="course-filter-row">
            {filters.map((filter, index) => (
              <button
                key={filter}
                className={`course-filter ${index === 0 ? "active" : ""}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="course-grid">
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <article key={program.title} className="course-card">
                <div className="course-visual">
                  <div className="course-duration">
                    <Clock size={18} />
                    4 months
                  </div>
                  <div className="course-icon">
                    <Icon size={44} />
                  </div>
                </div>

                <div className="course-meta">
                  <span className="course-level">Expert</span>
                  <span className="course-price">{program.price}</span>
                </div>

                <h2 className="course-title">{program.title}</h2>
                <p className="course-schedule">{program.schedule}</p>
                <p className="course-desc">{program.description}</p>

                <div className="course-footer">
                  <div className="stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <a href="/contact" className="nav-link" style={{ color: "#5b38f5" }}>
                    Join <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
