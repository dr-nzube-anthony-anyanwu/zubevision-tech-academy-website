import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/data";

export default function FAQ() {
  return (
    <section className="section">
      <div className="container faq-grid">
        <div className="faq-visual">
          <div className="faq-main-block">
            <div>
              <p className="faq-ai">AI</p>
              <p style={{ margin: 0, fontSize: 24, fontWeight: 950 }}>
                Build practical skills with ZubeVision
              </p>
            </div>
          </div>
          <div className="faq-small-block">
            <div>
              <p style={{ margin: 0, fontSize: 38, fontWeight: 950 }}>
                Learn. Build. Deploy.
              </p>
              <p style={{ color: "rgba(255,255,255,.74)", lineHeight: 1.7 }}>
                A learning experience designed for people who want to create
                useful AI products, not just finish lessons.
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow">FAQ</p>
          <h1 className="section-title" style={{ marginTop: 16 }}>
            We Always Ensure Best Course For Your Learning
          </h1>

          <div style={{ marginTop: 36 }}>
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0} className="faq-card">
                <summary>
                  {faq.question}
                  <ChevronDown size={26} />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
