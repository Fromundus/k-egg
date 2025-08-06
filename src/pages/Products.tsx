import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Heart, Plus, Filter, Star } from "lucide-react";
import ProductCard from "@/components/custom/ProductCard";

// Mock product data
// const products = [
//   {
//     id: 1,
//     name: "SAUSAGE EGG RICE",
//     description: "Savory sausage slices served over fluffy egg rice, topped with nori and seasoning.",
//     price: "PHP 89.00",
//     rating: 4.8,
//     reviews: 124,
//     image: "https://images.deliveryhero.io/image/fd-ph/products/26833709.jpg?width=%s",
//     category: "Rice Bowl",
//     isPopular: true
//   },
//   {
//     id: 2,
//     name: "CLASSIC CORNDOG",
//     description: "Premium beef franks coated with crunchy batter.",
//     price: "PHP 89.00",
//     rating: 4.9,
//     reviews: 89,
//     image: "https://images.deliveryhero.io/image/fd-ph/products/41804996.jpg?width=%s",
//     category: "Corndog",
//     isNew: true
//   },
//   {
//     id: 3,
//     name: "K-EGG SPAM",
//     description: "Brioche bread, spam, egg, cheddar cheese, choice of sweet mayo or sriracha dressing.",
//     price: "PHP 119.00",
//     rating: 4.7,
//     reviews: 156,
//     image: "https://images.deliveryhero.io/image/fd-ph/products/35271183.jpg?width=%s",
//     category: "Sandwich"
//   },
//   {
//     id: 4,
//     name: "BACON EGG RICE",
//     description: "Crispy bacon strips served over fluffy scrambled egg rice with savory seasoning and nori.",
//     price: "PHP 89.00",
//     rating: 4.8,
//     reviews: 203,
//     image: "https://images.deliveryhero.io/image/fd-ph/products/26833709.jpg?width=%s",
//     category: "Rice Bowl"
//   }
// ];

const products = [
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
    id: 2,
    name: "BACON EGG RICE",
    description: "Crispy bacon strips served over fluffy scrambled egg rice with savory seasoning and nori.",
    price: "PHP 89.00",
    rating: 4.8,
    reviews: 203,
    image: "https://images.deliveryhero.io/image/fd-ph/products/26833709.jpg?width=%s",
    category: "Rice Bowl"
  },
  {
    id: 3,
    name: "BULGOGI EGG RICE",
    description: "Tender Korean beef bulgogi over egg rice with nori and savory sauce.",
    price: "PHP 109.00",
    rating: 4.9,
    reviews: 150,
    image: "https://images.deliveryhero.io/image/fd-ph/products/31929022.jpg?width=%s",
    category: "Rice Bowl"
  },
  {
    id: 4,
    name: "SPAM EGG RICE",
    description: "Spam slices with fluffy egg rice, cheddar cheese, nori and choice of dressing.",
    price: "PHP 89.00",
    rating: 4.7,
    reviews: 98,
    image: "https://images.deliveryhero.io/image/fd-ph/products/31928755.jpg?width=%s",
    category: "Rice Bowl"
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
    id: 7,
    name: "RAMYEON CORNDOG",
    description: "Classic corndog topped with crispy ramen noodles.",
    price: "PHP 99.00",
    rating: 4.7,
    reviews: 65,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmR6cUKkPwYaakbJ0z3R2dIdwoOYSCYJiXmeYz6Vqo0GLiqpPGQonpJLeBtPNItld9gwE&usqp=CAU",
    category: "Corndog"
  },
  {
    id: 9,
    name: "CHICKEN/PORK FLOSS CORNDOG",
    description: "Crunchy corndog topped with savory chicken or pork floss.",
    price: "PHP 99.00",
    rating: 4.5,
    reviews: 47,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6Hq_Vp3OiNVHBHGTeJAiCJ75M0LRfTjMZHV276vUaS_Q8fSDYs7noBWoOHkv3xLIQGec&usqp=CAU",
    category: "Corndog"
  },
  {
    id: 10,
    name: "BUTTERNUT CORNDOG",
    description: "Sweet corndog with butternut coating.",
    price: "PHP 109.00",
    rating: 4.4,
    reviews: 30,
    image: "https://images.deliveryhero.io/image/fd-ph/products/41805193.jpg?width=%s",
    category: "Corndog"
  },
  {
    id: 11,
    name: "DARK CHOCO CORNDOG",
    description: "Dessert corndog coated with dark chocolate topping.",
    price: "PHP 109.00",
    rating: 4.4,
    reviews: 28,
    image: "https://images.deliveryhero.io/image/fd-ph/products/41805215.jpg?width=%s",
    category: "Corndog"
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
    id: 13,
    name: "K‑EGG BACON (Sandwich)",
    description: "Smoked bacon, egg, cheddar cheese in brioche bread with choice of dressing.",
    price: "PHP 119.00",
    rating: 4.8,
    reviews: 145,
    image: "https://images.deliveryhero.io/image/fd-ph/products/35271112.jpg?width=%s",
    category: "Sandwich"
  },
  {
    id: 14,
    name: "K‑EGG HAM (Sandwich)",
    description: "Ham, egg, cheddar cheese on brioche with sweet mayo or sriracha.",
    price: "PHP 119.00",
    rating: 4.6,
    reviews: 132,
    image: "https://images.deliveryhero.io/image/fd-ph/products/26806594.jpg?width=%s",
    category: "Sandwich"
  },
  {
    id: 15,
    name: "K‑EGG CHICKEN PESTO (Sandwich)",
    description: "Tender chicken pesto, egg and cheddar cheese in brioche, with dressing.",
    price: "PHP 129.00",
    rating: 4.8,
    reviews: 80,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNefiQ3zaMT2ISSimh3KMqjSXfhvrSrPPDgg&s",
    category: "Sandwich"
  },
  {
    id: 16,
    name: "K‑EGG CHICKEN KATSU (Sandwich)",
    description: "Breaded chicken katsu, egg, cheddar cheese in brioche with mayo or sriracha.",
    price: "PHP 129.00",
    rating: 4.8,
    reviews: 76,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGGFmeoexPm5vrfsKAyd0TvkQhTlTGXgsMoA&s",
    category: "Sandwich"
  },
  {
    id: 17,
    name: "K‑EGG PREMIUM BULGOGI (Sandwich)",
    description: "100% pure beef bulgogi, egg and cheddar in brioche, with sweet mayo or sriracha.",
    price: "PHP 139.00",
    rating: 5.0,
    reviews: 95,
    image: "https://images.deliveryhero.io/image/fd-ph/products/35271175.jpg?width=%s",
    category: "Sandwich"
  },
  {
    id: 18,
    name: "K‑EGG CLASSIC TOAST (Sandwich)",
    description: "Fluffy egg, cheddar cheese in brioche toast, with choice of mayo or sriracha.",
    price: "PHP 99.00",
    rating: 4.7,
    reviews: 110,
    image: "https://images.deliveryhero.io/image/fd-ph/Products/29609337.jpg?width=%s",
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
  {
    id: 20,
    name: "FRIES CHEESE FLAVOR",
    description: "Crispy golden fries generously dusted with savory cheese powder.",
    price: "PHP 79.00",
    rating: 4.8,
    reviews: 203,
    image: "https://img.lazcdn.com/g/ff/kf/S5713fa3ee25c45b2915d92377f4b51c71.jpg_720x720q80.jpg",
    category: "Fries"
  },
  {
    id: 21,
    name: "FRIES BBQ FLAVOR",
    description: "Crispy fries seasoned with smoky BBQ powder.",
    price: "PHP 99.00",
    rating: 4.7,
    reviews: 145,
    image: "https://img.lazcdn.com/g/ff/kf/S5713fa3ee25c45b2915d92377f4b51c71.jpg_720x720q80.jpg",
    category: "Fries"
  },
  {
    id: 22,
    name: "FRIES CAJUN FLAVOR",
    description: "Fries dusted with spicy Cajun seasoning.",
    price: "PHP 99.00",
    rating: 4.6,
    reviews: 120,
    image: "https://img.lazcdn.com/g/ff/kf/S5713fa3ee25c45b2915d92377f4b51c71.jpg_720x720q80.jpg",
    category: "Fries"
  }
];


const categories = ["All", "Corndog", "Sandwich", "Rice Bowl", "Tteokbokki", "Fries"];

const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="cream-gradient py-12">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 shadow-soft">
              <span className="text-2xl">🍽️</span>
              <span className="font-medium text-cafe-brown">Our Menu</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-fredoka font-bold text-cafe-brown">
              Delicious Dishes Just for You!
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Scramble into Korean Street Food Fun! 🥚✨
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            {/* Search Bar */}
            <div className="relative flex-1 w-full mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search delicious dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-2 border-kawaii-pink/30 focus:border-breakfast-orange kawaii-hover w-full"
              />
            </div>

            {/* Filter Button */}
            {/* <Button variant="outline" className="kawaii-hover">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button> */}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`kawaii-hover ${
                  selectedCategory === category 
                    ? "breakfast-gradient text-white border-0" 
                    : "border-kawaii-pink/30 hover:border-breakfast-orange"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing {filteredProducts.length} delicious {filteredProducts.length === 1 ? 'dish' : 'dishes'}
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-16 bg-background">
        <div className="container mx-auto px-4">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🥚</div>
              <h3 className="text-2xl font-fredoka font-bold text-cafe-brown mb-2">
                No dishes found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filters to find what you're craving!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard product={product} favorites={favorites} toggleFavorite={toggleFavorite} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Products;