import { Header } from "@/components/Header"
import { HeroSection } from "@/components/HeroSection"
import { Features } from "@/components/Features"
import { PredictionForms } from "@/components/PredictionForms"
import { Dashboard } from "@/components/Dashboard"
import { Footer } from "@/components/Footer"

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section id="home">
          <HeroSection />
        </section>
        <section id="features">
          <Features />
        </section>
        <section id="predict">
          <PredictionForms />
        </section>
        <section id="dashboard">
          <Dashboard />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
