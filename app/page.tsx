import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="site-shell">
      <Navbar />
      <Hero />
      <WhyUs />
      <Projects />
      <Footer />
    </main>
  );
}
