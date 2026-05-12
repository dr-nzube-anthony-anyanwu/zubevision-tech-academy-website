import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";

export default function Apply() {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348132757929";

  const message = encodeURIComponent(
    "Hello ZubeVision Tech Academy, I am interested in one of your AI programs. Please send me more details."
  );

  return (
    <section className="section section-white">
      <div className="container contact-panel">
        <div className="contact-grid">
          <div className="contact-copy">
            <p className="eyebrow" style={{ color: "#ffbe1a" }}>
              Contact Us
            </p>
            <h1 className="section-title" style={{ color: "#fff", marginTop: 16 }}>
              Talk to us about your AI learning path.
            </h1>
            <p>
              Ask questions about the programs, schedule, fees, and the best path
              for your current level. We will guide you clearly.
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${message}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              style={{ marginTop: 30 }}
            >
              <MessageCircle size={22} />
              Chat on WhatsApp
              <ArrowRight size={22} />
            </a>
          </div>

          <div className="contact-info">
            <h2 style={{ margin: 0, fontSize: 34, fontWeight: 950 }}>
              Get Program Guidance
            </h2>
            <p style={{ color: "#5d6078", lineHeight: 1.75, fontSize: 18 }}>
              Send us a message and we will help you choose between AI
              Engineering, Data Science, Analytics, or Automation.
            </p>

            <div style={{ marginTop: 28 }}>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${message}`}
                target="_blank"
                rel="noreferrer"
                className="contact-info-card"
              >
                <MessageCircle color="#5b38f5" />
                WhatsApp: +{whatsappNumber}
              </a>
              <div className="contact-info-card">
                <Phone color="#5b38f5" />
                Live online cohort support
              </div>
              <div className="contact-info-card">
                <Mail color="#5b38f5" />
                Fast response for registration questions
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
