import { Button } from "@/components/ui/button";
import { User, Moon } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
                🍽️ ServeMate
              </h1>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex md:ml-auto md:mr-4">
            <div className="flex items-baseline space-x-8">
              <a href="#home" className="text-foreground hover:text-primary transition-colors font-medium">
                Home
              </a>
              <a href="#foods" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                All Foods
              </a>
              <a href="#gallery" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Gallery
              </a>
            </div>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Moon className="h-5 w-5" />
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Login
            </Button>
            <Button variant="hero" size="sm">
              Log Out
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;