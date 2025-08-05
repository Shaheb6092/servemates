import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

interface FoodCardProps {
  id: number;
  name: string;
  category: string;
  origin: string;
  price: number;
  rating: number;
  sold: number;
  purchaseCount: number;
  image: string;
}

const FoodCard = ({ name, category, origin, price, rating, sold, purchaseCount, image }: FoodCardProps) => {
  return (
    <div className="bg-food-card-gradient rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-border/50">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-primary text-primary-foreground">
            🍽️ {name}
          </Badge>
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-4">
          <h4 className="text-sm text-yellow-400 mb-1">Category: {category}</h4>
          <p className="text-sm text-muted-foreground mb-1">Origin: {origin}</p>
          <p className="text-lg font-bold text-primary mb-1">${price}</p>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>{rating}</span>
            </div>
            <span>Sold: {sold}</span>
          </div>
          
          <p className="text-sm text-muted-foreground mt-1">
            Purchase: {purchaseCount}
          </p>
        </div>
        
        <div className="flex gap-3">
          <Button variant="secondary" size="sm" className="flex-1">
            Add
          </Button>
          <Button variant="food" size="sm" className="flex-1">
            Update
          </Button>
          <Button variant="destructive" size="sm" className="flex-1">
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;