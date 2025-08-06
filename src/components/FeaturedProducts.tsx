import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Plus, Star, ArrowRight } from "lucide-react";
import { useState } from "react";
import ProductCard from "./custom/ProductCard";
import { useNavigate } from "react-router-dom";

const featuredProducts = [
  {
    id: 1,
    name: "SAUSAGE EGG RICE",
    description: "Savory sausage slices served over fluffy egg rice, topped with nori and seasoning.",
    price: "PHP 89.00",
    rating: 4.8,
    reviews: 124,
    image: "https://images.deliveryhero.io/image/fd-ph/products/28145147.jpg?width=%s",
    category: "Rice Bowl",
    isPopular: true
  },
  {
    id: 5,
    name: "CLASSIC CORNDOG",
    description: "Premium beef franks coated with crunchy batter.",
    price: "PHP 89.00",
    rating: 4.9,
    reviews: 89,
    image: "https://images.deliveryhero.io/image/fd-ph/products/41804996.jpg?width=%s",
    category: "Corndog",
    isNew: true
  },
  {
    id: 12,
    name: "K‑EGG SPAM (Sandwich)",
    description: "Brioche bread filled with spam, egg, cheddar cheese, sweet mayo or sriracha.",
    price: "PHP 119.00",
    rating: 4.7,
    reviews: 156,
    image: "https://images.deliveryhero.io/image/fd-ph/products/35271183.jpg?width=%s",
    category: "Sandwich"
  },
  {
    id: 19,
    name: "TTEOKBOKKI",
    description: "Spicy Korean rice cakes in gochujang sauce.",
    price: "PHP 89.00",
    rating: 4.6,
    reviews: 60,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv7d_uZKnbGYBLhtq5k9Fv-uLuNwR4ZW9KvQ&s",
    category: "Tteokbokki"
  },
];


const FeaturedProducts = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  const navigate = useNavigate();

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
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredProducts.map((product) => (
            <ProductCard product={product} favorites={favorites} toggleFavorite={toggleFavorite} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-breakfast-orange text-breakfast-orange hover:bg-breakfast-orange hover:text-white kawaii-hover"
            onClick={() => navigate('/products')}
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