import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import egg from '../assets/egg.png';
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 cream-gradient"></div>
      
      {/* Decorative floating elements */}
      <div className="absolute top-20 left-10 w-8 h-8 bg-kawaii-pink rounded-full animate-float opacity-60"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-mint-green rounded-full animate-float opacity-50" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-32 left-20 w-10 h-10 bg-accent rounded-full animate-float opacity-40" style={{animationDelay: '2s'}}></div>

      <div className="container mx-auto px-4 lg:px-8 py-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center justify-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-breakfast-orange font-medium">
                <Star className="h-5 w-5 fill-current" />
                <span>Fresh & Delicious Since 2025</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-fredoka font-bold text-cafe-brown leading-tight">
                Korean Snack{" "}
                <span className="text-egg-yolk">Adventure!</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-md">
                From the viral Egg Drop sandwiches to Korean corndogs—plus rice bowls topped with bulgogi, spam, bacon, or ham—K‑Egg is the most in‑demand K‑food venture in the Philippines today.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="breakfast-gradient text-white border-0 kawaii-hover group text-lg px-8 py-6"
              >
                Order Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-breakfast-orange text-breakfast-orange hover:bg-breakfast-orange hover:text-white kawaii-hover text-lg px-8 py-6"
                onClick={() => navigate('/products')}
              >
                Browse Menu
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 pt-4 w-full justify-center sm:justify-start md:justify-start lg:justify-start">
              <div className="text-center">
                <div className="text-2xl font-fredoka font-bold text-cafe-brown">1000+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-fredoka font-bold text-cafe-brown">4.9★</div>
                <div className="text-sm text-muted-foreground">App Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-fredoka font-bold text-cafe-brown">30min</div>
                <div className="text-sm text-muted-foreground">Avg Delivery</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-warm">
              <img 
                src={heroImage} 
                alt="Delicious breakfast spread with eggs and morning treats"
                className="w-full h-[500px] object-cover"
              />
              
              {/* Floating badges */}
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-soft">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">🚚</span>
                  <span className="font-medium text-cafe-brown">Free Delivery</span>
                </div>
              </div>
              
              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-soft">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">⏰</span>
                  <span className="font-medium text-cafe-brown">Open 24/7</span>
                </div>
              </div>
            </div>

            {/* Cute mascot */}
            <div className="absolute bottom-0 -left-8 w-20 h-20 rounded-full flex items-center justify-center shadow-kawaii egg-bounce">
              {/* <span className="text-3xl">🥚</span> */}
              <img src={egg} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;