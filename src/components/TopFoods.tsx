import FoodCard from "./FoodCard";
import { Button } from "@/components/ui/button";
import burgerImg from "@/assets/burger.jpg";
import bbqImg from "@/assets/bbq.jpg";
import saladImg from "@/assets/salad.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import chickenImg from "@/assets/chicken.jpg";
import noodlesImg from "@/assets/noodles.jpg";

const foods = [
  {
    id: 1,
    name: "BBQ",
    category: "BBQ Ribs with Fries",
    origin: "Italian",
    price: 300,
    rating: 4.8,
    sold: 60,
    purchaseCount: 4,
    image: bbqImg
  },
  {
    id: 2,
    name: "Chicken",
    category: "Chicken",
    origin: "China",
    price: 12,
    rating: 4.7,
    sold: 32,
    purchaseCount: 1,
    image: chickenImg
  },
  {
    id: 3,
    name: "Noodles",
    category: "Noodles with Spring Onions",
    origin: "China",
    price: 8,
    rating: 4.9,
    sold: 5,
    purchaseCount: 4,
    image: noodlesImg
  },
  {
    id: 4,
    name: "Salad",
    category: "Caesar Salad",
    origin: "Bangladesh",
    price: 200,
    rating: 4.6,
    sold: 2,
    purchaseCount: 2,
    image: saladImg
  },
  {
    id: 5,
    name: "Pizza",
    category: "Pepperoni Pizza",
    origin: "Japan",
    price: 250,
    rating: 4.8,
    sold: 2,
    purchaseCount: 1,
    image: pizzaImg
  },
  {
    id: 6,
    name: "Burger",
    category: "Burger",
    origin: "Bangladesh",
    price: 350,
    rating: 4.7,
    sold: 70,
    purchaseCount: 1,
    image: burgerImg
  }
];

const TopFoods = () => {
  return (
    <section id="foods" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Top 6 Foods</h2>
          <p className="text-muted-foreground text-lg">Discover our most popular dishes</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {foods.map((food) => (
            <FoodCard key={food.id} {...food} />
          ))}
        </div>
        
        <div className="text-center">
          <Button variant="hero" size="lg">
            All Foods
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TopFoods;