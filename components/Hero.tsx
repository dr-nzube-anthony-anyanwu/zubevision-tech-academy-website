"use client";

import { ArrowRight, BookOpen, Code2, DatabaseZap } from "lucide-react";

const steps = [
  { label: "Learn", text: "Clear live teaching", icon: BookOpen, color: "gold" },
  { label: "Build", text: "Hands-on AI projects", icon: Code2, color: "blue" },
  { label: "Deploy", text: "Launch real systems", icon: DatabaseZap, color: "pink" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <p className="hero-kicker">
            Online <span>Learning</span> Course
          </p>
          <h1 className="hero-title">
            Explore Your Skills With <span>Online</span> Class
          </h1>
          <p className="hero-copy">
            Learn practical AI engineering, data science, analytics, and
            automation in live online classes built for real projects.
          </p>

          <div className="hero-actions">
            <a href="/courses" className="btn-primary">
              Start a Course <ArrowRight size={20} />
            </a>
            <a href="/about" className="btn-secondary">
              About Us
            </a>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-logo-panel">
            <div className="hero-dashboard-card">
              <div className="dashboard-topline">
                <span>AI Cohort Dashboard</span>
                <strong>Live</strong>
              </div>
              <div className="dashboard-metric">
                <p>Capstone readiness</p>
              </div>
              <div className="dashboard-progress">
                <span />
              </div>
              <div className="dashboard-score-row">
                <span>Progress score</span>
                <strong>82%</strong>
              </div>
              <div className="dashboard-grid">
                <div>
                  <small>Projects</small>
                  <strong>12</strong>
                </div>
                <div>
                  <small>Mentor checks</small>
                  <strong>4/wk</strong>
                </div>
              </div>
              <div className="dashboard-chip-row">
                <span>AI Agents</span>
                <span>Data Apps</span>
                <span>Automation</span>
              </div>
            </div>
          </div>

          <div className="hero-stack">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="hero-stack-item">
                  <span className={`hero-icon ${step.color}`}>
                    <Icon size={32} />
                  </span>
                  <div>
                    <p className="hero-stack-title">{step.label}</p>
                    <p className="hero-stack-text">{step.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
