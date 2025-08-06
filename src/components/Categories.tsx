import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Corndog",
    description: "Fresh eggs prepared your way",
    icon: "🌭",
    count: 10,
    color: "bg-egg-yolk/20 hover:bg-egg-yolk/30"
  },
  {
    id: 2,
    name: "Sandwich",
    description: "Start your day right",
    icon: "🥪",
    count: 7,
    color: "bg-breakfast-orange/20 hover:bg-breakfast-orange/30"
  },
  {
    id: 3,
    name: "Rice Bowl",
    description: "Best value meal deals",
    icon: "🍚",
    count: 5,
    color: "bg-kawaii-pink/30 hover:bg-kawaii-pink/40"
  },
  {
    id: 5,
    name: "Fries",
    description: "Delicious accompaniments",
    icon: "🍟",
    count: 3,
    color: "bg-accent/30 hover:bg-accent/40"
  },
];

const Categories = () => {
  return (
    <section className="py-16 cream-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 shadow-soft">
            <span className="text-2xl">🍴</span>
            <span className="font-medium text-cafe-brown">Menu Categories</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-fredoka font-bold text-cafe-brown">
            What's Your Craving?
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our delicious categories and find exactly what you're looking for. 🥚✨
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((category) => (
            <Card 
              key={category.id} 
              className={`group cursor-pointer border-0 shadow-soft kawaii-hover transition-all duration-300 ${category.color}`}
            >
              <CardContent className="p-6 text-center space-y-3">
                {/* Icon */}
                <div className="text-4xl md:text-5xl group-hover:animate-wiggle">
                  {category.icon}
                </div>
                
                {/* Category Info */}
                <div className="space-y-1">
                  <h3 className="font-fredoka font-semibold text-cafe-brown group-hover:text-breakfast-orange transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground hidden md:block">
                    {category.description}
                  </p>
                  <div className="text-xs font-medium text-breakfast-orange">
                    {category.count} items
                  </div>
                </div>

                {/* Hover Arrow */}
                <ArrowRight className="h-4 w-4 mx-auto text-breakfast-orange opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Fun Stats */}
        {/* <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft">
            <div className="text-3xl mb-2">🥚</div>
            <div className="text-2xl font-fredoka font-bold text-cafe-brown">500+</div>
            <div className="text-sm text-muted-foreground">Fresh Eggs Daily</div>
          </div>
          
          <div className="text-center bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft">
            <div className="text-3xl mb-2">⏰</div>
            <div className="text-2xl font-fredoka font-bold text-cafe-brown">24/7</div>
            <div className="text-sm text-muted-foreground">Always Open</div>
          </div>
          
          <div className="text-center bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft">
            <div className="text-3xl mb-2">🚚</div>
            <div className="text-2xl font-fredoka font-bold text-cafe-brown">30min</div>
            <div className="text-sm text-muted-foreground">Fast Delivery</div>
          </div>
          
          <div className="text-center bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft">
            <div className="text-3xl mb-2">⭐</div>
            <div className="text-2xl font-fredoka font-bold text-cafe-brown">4.9</div>
            <div className="text-sm text-muted-foreground">Customer Rating</div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Categories;