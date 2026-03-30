import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import MissionStrip from "@/components/MissionStrip";
import Navbar from "@/components/Navbar";
import NewsCards from "@/components/NewsCards";
import NewsletterCTA from "@/components/NewsletterCTA";
import Programs from "@/components/Programs";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <MissionStrip />
      <About />
      <NewsCards />
      <Programs />
      <NewsletterCTA />
      <Footer />
    </main>
  );
}
