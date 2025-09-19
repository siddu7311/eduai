import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

export default function Navbar({ isAuthenticated = true, onLogout }: NavbarProps) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { name: "Home", path: "/" },
    { name: "Notes", path: "/notes" },
    { name: "Summarize", path: "/summarize" },
    { name: "Questions", path: "/questions" },
    { name: "Quiz", path: "/quiz" },
  ];

  const handleLogout = () => {
    console.log('Logout triggered');
    onLogout?.();
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">EA</span>
            </div>
            <span className="font-semibold text-lg text-foreground">EduAI Hub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navigationItems.map((item) => (
              <Link key={item.path} href={item.path} data-testid={`link-${item.name.toLowerCase()}`}>
                <Button
                  variant={location === item.path ? "default" : "ghost"}
                  size="sm"
                  className="hover-elevate"
                >
                  {item.name}
                </Button>
              </Link>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="ml-4 hover-elevate"
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems.map((item) => (
                <Link key={item.path} href={item.path} data-testid={`link-mobile-${item.name.toLowerCase()}`}>
                  <Button
                    variant={location === item.path ? "default" : "ghost"}
                    size="sm"
                    className="w-full justify-start hover-elevate"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Button>
                </Link>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="w-full justify-start mt-4 hover-elevate"
                data-testid="button-mobile-logout"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}