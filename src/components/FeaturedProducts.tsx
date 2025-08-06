import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Plus, Star, ArrowRight } from "lucide-react";
import { useState } from "react";

const featuredProducts = [
  {
    id: 1,
    name: "SAUSAGE EGG RICE",
    description: "Savory sausage slices served over fluffy egg rice, topped with nori and seasoning.",
    price: "PHP 89.00",
    rating: 4.8,
    reviews: 124,
    image: "https://images.deliveryhero.io/image/fd-ph/products/26833709.jpg?width=%s",
    category: "Rice Bowl",
    isPopular: true
  },
  {
    id: 2,
    name: "CLASSIC CORNDOG",
    description: "Premium beef franks coated with crunchy batter.",
    price: "PHP 89.00",
    rating: 4.9,
    reviews: 89,
    image: "https://images.deliveryhero.io/image/fd-ph/products/41804996.jpg?width=%s",
    category: "Corndog",
    isNew: true
  },
  {
    id: 3,
    name: "K-EGG SPAM",
    description: "Brioche bread, spam, egg, cheddar cheese, choice of sweet mayo or sriracha dressing.",
    price: "PHP 119.00",
    rating: 4.7,
    reviews: 156,
    image: "https://images.deliveryhero.io/image/fd-ph/products/35271183.jpg?width=%s",
    category: "Sandwich"
  },
  {
    id: 4,
    name: "BACON EGG RICE",
    description: "Crispy bacon strips served over fluffy scrambled egg rice with savory seasoning and nori.",
    price: "PHP 89.00",
    rating: 4.8,
    reviews: 203,
    image: "https://images.deliveryhero.io/image/fd-ph/products/26833709.jpg?width=%s",
    category: "Rice Bowl"
  }
];


const FeaturedProducts = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 bg-kawaii-pink rounded-full px-4 py-2">
            <span className="text-2xl">⭐</span>
            <span className="font-medium text-cafe-brown">Featured Today</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-fredoka font-bold text-cafe-brown">
            Our Most Loved Dishes
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hand-picked favorites that our customers can't get enough of. 
            Made fresh daily with love and the finest ingredients! 💕
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group overflow-hidden border-0 shadow-soft kawaii-hover bg-card">
              <div className="relative">
                {/* Product Image/Emoji */}
                <div className="h-full breakfast-gradient relative overflow-hidden">
                  <span className="group-hover:scale-110 transition-transform duration-300">
                    <img className="w-full" src={product.image} alt="" />
                  </span>
                  
                  {/* Badges */}
                  {product.isPopular && (
                    <div className="absolute top-3 left-3 bg-egg-yolk text-cafe-brown rounded-full px-3 py-1 text-xs font-medium">
                      🔥 Popular
                    </div>
                  )}
                  {product.isNew && (
                    <div className="absolute top-3 left-3 bg-mint-green text-cafe-brown rounded-full px-3 py-1 text-xs font-medium">
                      ✨ New
                    </div>
                  )}

                  {/* Favorite Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                    onClick={() => toggleFavorite(product.id)}
                  >
                    <Heart 
                      className={`h-4 w-4 ${
                        favorites.includes(product.id) 
                          ? 'fill-red-500 text-red-500' 
                          : 'text-gray-500'
                      }`}
                    />
                  </Button>
                </div>

                <CardContent className="p-4 space-y-3">
                  {/* Category */}
                  <div className="text-xs font-medium text-breakfast-orange uppercase tracking-wider">
                    {product.category}
                  </div>

                  {/* Product Info */}
                  <div>
                    <h3 className="font-fredoka font-semibold text-lg text-cafe-brown mb-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-egg-yolk text-egg-yolk" />
                      <span className="font-medium text-sm">{product.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      ({product.reviews} reviews)
                    </span>
                  </div>

                  {/* Price and Add Button */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xl font-fredoka font-bold text-cafe-brown">
                      {product.price}
                    </span>
                    
                    <Button 
                      size="sm"
                      className="breakfast-gradient text-white border-0 kawaii-hover group"
                    >
                      <Plus className="h-4 w-4 mr-1 group-hover:rotate-90 transition-transform" />
                      Add
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-breakfast-orange text-breakfast-orange hover:bg-breakfast-orange hover:text-white kawaii-hover"
          >
            View All Menu Items
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;