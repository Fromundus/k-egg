import React from 'react'
import { Card, CardContent } from '../ui/card'
import { Button } from '../ui/button'
import { Heart, Plus, Star } from 'lucide-react'

const ProductCard = ({ product, favorites, toggleFavorite }) => {
  return (
    <Card key={product.id} className="group overflow-hidden border shadow-soft kawaii-hover bg-card">
        <div className="relative">
            {/* Product Image/Emoji */}
            <div className="h-60 breakfast-gradient relative overflow-hidden">
                <img className="object-cover object-center h-full w-full" src={product.image} alt="" />
            {/* <span className="group-hover:scale-110 transition-transform duration-300">
            </span> */}
            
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
  )
}

export default ProductCard
