import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Search, User, Menu } from "lucide-react";

const Header = () => {
  const navigationItems = [
    "Home",
    "Workplace Relations", 
    "Training",
    "Resources",
    "Learning Hub",
    "Company News",
    "Support"
  ];

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-background/95">
      <div className="container mx-auto px-6">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-3 border-b border-border/50">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <div className="w-4 h-4 bg-primary-foreground rounded-sm"></div>
              </div>
              <div>
                <h1 className="font-bold text-lg text-foreground">InsuraCore</h1>
                <p className="text-xs text-muted-foreground">Corporate Portal</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Portal Status:</span>
              <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                Online
              </Badge>
            </div>
            <Button variant="ghost" size="sm" className="gap-2">
              <Search className="w-4 h-4" />
              Search
            </Button>
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-4 h-4" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-secondary rounded-full"></div>
            </Button>
            <Button variant="ghost" size="sm">
              <User className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="py-4">
          <div className="flex items-center justify-between">
            <div className="hidden md:flex items-center gap-8">
              {navigationItems.map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    index === 0 
                      ? "text-primary border-b-2 border-primary pb-4" 
                      : "text-muted-foreground pb-4"
                  }`}
                >
                  {item}
                </a>
              ))}
            </div>
            
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>

            <div className="flex items-center gap-3">
              <Badge variant="outline" className="hidden sm:flex">
                Last Login: Today 9:32 AM
              </Badge>
              <Button size="sm" className="bg-primary hover:bg-primary-hover">
                Quick Access
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;