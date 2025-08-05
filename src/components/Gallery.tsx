import burgerImg from "@/assets/burger.jpg";
import bbqImg from "@/assets/bbq.jpg";
import saladImg from "@/assets/salad.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import chickenImg from "@/assets/chicken.jpg";
import noodlesImg from "@/assets/noodles.jpg";

const Gallery = () => {
  const galleryImages = [
    { src: burgerImg, alt: "Gourmet Burger" },
    { src: pizzaImg, alt: "Pizza Margherita" },
    { src: chickenImg, alt: "Grilled Chicken" },
    { src: bbqImg, alt: "BBQ Ribs" },
    { src: saladImg, alt: "Caesar Salad" },
    { src: noodlesImg, alt: "Asian Noodles" },
    { src: burgerImg, alt: "Burger with Fries" },
    { src: pizzaImg, alt: "Fresh Pizza" },
    { src: chickenImg, alt: "Chicken Breast" }
  ];

  return (
    <section 
      id="gallery" 
      className="py-16 bg-hero-gradient relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url(${bbqImg})`
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Gallery</h2>
          <p className="text-gray-200 text-lg">Browse our delicious food collection</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="relative overflow-hidden rounded-xl group cursor-pointer"
            >
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-semibold text-lg">{image.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;