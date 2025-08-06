import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search, ShoppingCart, Truck } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Browse & Choose",
    description: "Explore our delicious menu and pick your favorite egg dishes and breakfast items",
    icon: Search,
    emoji: "🔍",
    color: "bg-kawaii-pink/20",
    borderColor: "border-kawaii-pink/30"
  },
  {
    id: 2,
    title: "Order & Pay",
    description: "Add items to cart, customize your order, and pay securely through our app",
    icon: ShoppingCart,
    emoji: "🛒",
    color: "bg-egg-yolk/20",
    borderColor: "border-egg-yolk/30"
  },
  {
    id: 3,
    title: "Enjoy Fresh Food",
    description: "Sit back and relax while we prepare and deliver your hot, fresh meal to you",
    icon: Truck,
    emoji: "🎉",
    color: "bg-mint-green/20",
    borderColor: "border-mint-green/30"
  }
];

const HowItWorks = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/30 rounded-full px-4 py-2">
            <span className="text-2xl">🤔</span>
            <span className="font-medium text-cafe-brown">How It Works</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-fredoka font-bold text-cafe-brown">
            From Craving to{" "}
            <span className="text-breakfast-orange">Satisfaction</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Getting your favorite K-Egg meals is as easy as 1-2-3! 
            Here's how we make food ordering simple and delightful.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line - Hidden on mobile */}
          <div className="hidden lg:block absolute top-24 left-1/2 transform -translate-x-1/2 w-full max-w-4xl">
            <div className="flex justify-between items-center px-16">
              <div className="w-32 h-0.5 bg-gradient-to-r from-kawaii-pink/50 to-egg-yolk/50"></div>
              <div className="w-32 h-0.5 bg-gradient-to-r from-egg-yolk/50 to-mint-green/50"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <Card 
                key={step.id} 
                className={`relative border-2 ${step.borderColor} ${step.color} shadow-soft kawaii-hover group`}
              >
                <CardContent className="p-8 text-center space-y-6">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 breakfast-gradient rounded-full flex items-center justify-center text-white font-fredoka font-bold shadow-warm">
                    {step.id}
                  </div>

                  {/* Icon */}
                  <div className="space-y-4">
                    <div className="text-6xl group-hover:animate-bounce">
                      {step.emoji}
                    </div>
                    
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${step.color.replace('/20', '/30')} group-hover:scale-110 transition-transform`}>
                      <step.icon className="h-8 w-8 text-cafe-brown" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-fredoka font-bold text-cafe-brown">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow for mobile */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden flex justify-center pt-4">
                      <ArrowRight className="h-6 w-6 text-breakfast-orange" />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-fredoka font-bold text-cafe-brown">
              Ready to Start Your K-Egg Journey?
            </h3>
            <p className="text-muted-foreground">
              Join thousands of happy customers who love our fresh, delicious meals!
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="breakfast-gradient text-white border-0 kawaii-hover group"
            >
              Order Your First Meal
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            {/* <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-breakfast-orange text-breakfast-orange hover:bg-breakfast-orange hover:text-white kawaii-hover"
            >
              Download Our App
            </Button> */}
          </div>

          {/* Trust indicators */}
          <div className="flex items-center justify-center space-x-8 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <span className="text-lg">🔒</span>
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-lg">⚡</span>
              <span>Fast Delivery</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-lg">🎯</span>
              <span>Order Tracking</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;