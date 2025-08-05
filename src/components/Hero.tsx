import { Button } from "@/components/ui/button";
import heroFood from "@/assets/hero-food.jpg";

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-[600px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${heroFood})`
      }}
    >
      <div className="text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Tantalizing Flavors,
          <br />
          <span className="text-primary">Anytime Anywhere</span>
        </h1>
        <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          Experience gourmet dishes with the convenience of online ordering
        </p>
        <Button variant="hero" size="hero" className="text-lg">
          All Foods
        </Button>
      </div>
    </section>
  );
};

export default Hero;