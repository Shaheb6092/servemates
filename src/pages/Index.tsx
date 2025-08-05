import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import TopFoods from "@/components/TopFoods";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <TopFoods />
      <Gallery />
      <Footer />
    </div>
  );
};

export default Index;
