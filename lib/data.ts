import {
  Bot,
  BrainCircuit,
  ChartNoAxesCombined,
  Clock,
  Code2,
  DatabaseZap,
  GraduationCap,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Projects", href: "/projects" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact us", href: "/contact" },
];

export const programs = [
  {
    title: "Full-Stack AI Engineering",
    price: "NGN 200,000",
    schedule: "Saturdays, 8 PM - 10 PM WAT",
    duration: "4 months: 3 months classes + 1 month capstone",
    icon: Code2,
    description:
      "Build modern AI products end to end, from polished interfaces to APIs, databases, LLM integrations, and deployment.",
    outcomes: [
      "AI chatbots and assistants",
      "Frontend and backend APIs",
      "Production-style deployments",
      "Portfolio capstone project",
    ],
  },
  {
    title: "AI Agentic Data Science",
    price: "NGN 300,000",
    schedule: "Sundays, 8 PM - 10 PM WAT",
    duration: "4 months: 3 months classes + 1 month capstone",
    icon: BrainCircuit,
    description:
      "Use machine learning, LLMs, and agentic workflows to turn raw data into practical decision systems.",
    outcomes: [
      "AI-supported data workflows",
      "Reproducible analysis systems",
      "ML-powered decision tools",
      "Healthcare and business datasets",
    ],
  },
  {
    title: "AI Agentic Data Analytics",
    price: "NGN 250,000",
    schedule: "Wednesdays, 8 PM - 10 PM WAT",
    duration: "4 months: 3 months classes + 1 month capstone",
    icon: ChartNoAxesCombined,
    description:
      "Learn analytics, dashboards, AI-assisted reporting, business intelligence, and insight communication.",
    outcomes: [
      "AI-assisted data analysis",
      "Dashboards and reports",
      "Analytics task automation",
      "Clear stakeholder storytelling",
    ],
  },
  {
    title: "AI Automation Workflow & System Engineering",
    price: "NGN 300,000",
    schedule: "Fridays, 8 PM - 10 PM WAT",
    duration: "4 months: 3 months classes + 1 month capstone",
    icon: Workflow,
    description:
      "Design AI automations that connect apps, APIs, databases, WhatsApp flows, and business processes.",
    outcomes: [
      "AI workflow automations",
      "API-connected systems",
      "Business process design",
      "Client-ready automation projects",
    ],
  },
];

export const highlights = [
  {
    title: "Real systems",
    description:
      "Students build useful AI products that solve practical business, healthcare, education, and automation problems.",
    icon: DatabaseZap,
  },
  {
    title: "AI-first curriculum",
    description:
      "Every path is shaped around modern AI engineering, agentic workflows, and automation practices.",
    icon: Bot,
  },
  {
    title: "Portfolio outcomes",
    description:
      "Each program ends with a capstone project students can present, explain, and improve.",
    icon: GraduationCap,
  },
  {
    title: "Global standards",
    description:
      "The training feels local and accessible, while the systems students build are globally relevant.",
    icon: ShieldCheck,
  },
];

export const stats = [
  { label: "Course Duration", value: "4 Months", icon: Clock },
  { label: "Learning Style", value: "Live Online", icon: Users },
  { label: "Final Outcome", value: "Capstone", icon: GraduationCap },
];

export const trustSignals = [
  { label: "Learn", description: "Guided live classes with clear, human teaching.", icon: Sparkles },
  { label: "Build", description: "Hands-on projects with practical engineering habits.", icon: Code2 },
  { label: "Deploy", description: "Launch work online and understand how real systems run.", icon: Network },
];

export const projects = [
  "AI admissions chatbot",
  "AI receptionist system",
  "Healthcare AI assistant",
  "Grant writing assistant",
  "AI-powered analytics dashboard",
  "Business workflow automation",
];

export const faqs = [
  {
    question: "Is this just another tutorial course?",
    answer:
      "No. ZubeVision Tech Academy is focused on real-world AI systems. Students learn by building practical solutions that can be used in business, healthcare, education, and automation.",
  },
  {
    question: "Do I need to be an expert before joining?",
    answer:
      "No. You need consistency, curiosity, and basic computer literacy. Some paths benefit from basic Python or data knowledge, but the academy is designed to guide students step by step.",
  },
  {
    question: "Will I build projects?",
    answer:
      "Yes. Every program includes practical projects and a final capstone project.",
  },
  {
    question: "How do I register?",
    answer:
      "Use the WhatsApp button to request the current cohort details, payment confirmation steps, and program guidance.",
  },
];
