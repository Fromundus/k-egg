import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, User } from "lucide-react";
import { useState } from "react";
import logo from '../assets/logo.png';
import { NavLink } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn] = useState(false); // This would come from auth context

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="rounded-full flex items-center justify-center shadow-soft">
            <img className="w-20" src={logo} alt="" />
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {/* <NavLink to={'/'} className="font-medium hover:text-breakfast-orange transition-colors">
            Home
          </NavLink>
          <NavLink to={'/products'} className="font-medium hover:text-breakfast-orange transition-colors">
            Products
          </NavLink> */}

          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-medium transition-colors hover:text-breakfast-orange ${
                isActive ? 'text-breakfast-orange' : ''
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `font-medium transition-colors hover:text-breakfast-orange ${
                isActive ? 'text-breakfast-orange' : ''
              }`
            }
          >
            Products
          </NavLink>


          {/* <a href="#" className="font-medium hover:text-breakfast-orange transition-colors">About</a>
          <a href="#" className="font-medium hover:text-breakfast-orange transition-colors">Contact</a> */}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          {isLoggedIn ? (
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </Button>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Button variant="ghost">Login</Button>
              <Button className="breakfast-gradient text-white border-0 kawaii-hover">
                Sign Up
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <Button 
          variant="ghost" 
          size="icon"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <nav className="space-y-3">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `block font-medium hover:text-breakfast-orange transition-colors ${
                    isActive ? 'text-breakfast-orange' : ''
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `block font-medium hover:text-breakfast-orange transition-colors ${
                    isActive ? 'text-breakfast-orange' : ''
                  }`
                }
              >
                Products
              </NavLink>
            </nav>
            
            <div className="pt-4 border-t space-y-2">
              {isLoggedIn ? (
                <div className="flex items-center justify-between">
                  <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                    <ShoppingCart className="h-4 w-4" />
                    <span>Cart (3)</span>
                  </Button>
                  <Button variant="ghost" size="sm">
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-center">Login</Button>
                  <Button className="w-full breakfast-gradient text-white border-0">
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;