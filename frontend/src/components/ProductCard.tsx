import { useState, useEffect, type MouseEvent } from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export type ProductCardProps = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  discount?: number;
  brand?: string;
};

const ProductCard = ({ id, name, price, originalPrice, image, discount, brand }: ProductCardProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isFavorite, setIsFavorite] = useState(false);
  const [userRating, setUserRating] = useState<number>(0);
  const [averageRating, setAverageRating] = useState<number>(0);
  const [totalRatings, setTotalRatings] = useState<number>(0);

  const handleOrderNow = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    
    if (!isLoggedIn) {
      toast({
        title: "Login Required",
        description: "Please login to place an order",
        variant: "destructive"
      });
      navigate("/login");
    } else {
      navigate("/checkout");
    }
  };

  const handleAddToCart = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    toast({
      title: "Added to Cart",
      description: `${name} has been added to your cart`,
    });
  };

  const handleToggleFavorite = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? "Removed from Favourites" : "Added to Favourites",
      description: isFavorite ? `${name} has been removed` : `${name} has been added`,
    });
  };

  const ratingsKey = `product_ratings_${id}`;
  const userRatingKey = `user_rating_${id}`;

  const getStoredRatings = () => {
    if (typeof window === "undefined") return [];
    const savedRatings = localStorage.getItem(ratingsKey);
    if (!savedRatings) return [];
    try {
      const parsed = JSON.parse(savedRatings);
      if (Array.isArray(parsed)) {
        return parsed
          .map((value) => Number(value))
          .filter((value) => !Number.isNaN(value) && value >= 1 && value <= 5);
      }
      return [];
    } catch {
      return [];
    }
  };

  // Load ratings from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    const ratings = getStoredRatings();
    const savedUserRating = localStorage.getItem(userRatingKey);
    if (savedUserRating) {
      const parsedRating = parseInt(savedUserRating);
      if (!Number.isNaN(parsedRating)) {
        setUserRating(parsedRating);
      }
    }
    if (ratings.length > 0) {
      const avg = ratings.reduce((sum: number, r: number) => sum + r, 0) / ratings.length;
      setAverageRating(avg);
      setTotalRatings(ratings.length);
    }
  }, [id]);

  const handleRatingClick = (rating: number, e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (typeof window === "undefined") return;
    
    // Get existing ratings
    const ratings = getStoredRatings();
    
    // Remove old rating from this user if exists
    const oldUserRating = localStorage.getItem(userRatingKey);
    if (oldUserRating) {
      const oldRating = parseInt(oldUserRating);
      if (!Number.isNaN(oldRating)) {
        const index = ratings.indexOf(oldRating);
        if (index > -1) {
          ratings.splice(index, 1);
        }
      }
    }
    
    // Add new rating
    ratings.push(rating);
    localStorage.setItem(ratingsKey, JSON.stringify(ratings));
    localStorage.setItem(userRatingKey, rating.toString());
    
    // Update state
    setUserRating(rating);
    const avg = ratings.reduce((sum: number, r: number) => sum + r, 0) / ratings.length;
    setAverageRating(avg);
    setTotalRatings(ratings.length);
    
    toast({
      title: "Rating Submitted",
      description: `You rated this product ${rating} star${rating > 1 ? 's' : ''}`,
    });
  };

  return (
    <Link to={`/product/${id}`} className="group block h-full">
      <div className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow h-full flex flex-col">
        {/* Product Image */}
        <div className="relative h-80 overflow-hidden flex-shrink-0">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {typeof discount === "number" && (
            <span className="absolute top-2 left-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              {`${discount}% OFF`}
            </span>
          )}
          
          {/* Favorite Button */}
          <button
            onClick={handleToggleFavorite}
            className={`absolute top-2 right-2 p-2 rounded-full transition-all ${
              isFavorite
                ? 'bg-accent text-accent-foreground'
                : 'bg-background/80 hover:bg-accent hover:text-accent-foreground'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-3 flex-1 flex flex-col">
          {brand && (
            <p className="text-xs text-muted-foreground uppercase tracking-wide">{brand}</p>
          )}
          <h3 className="font-medium text-base line-clamp-2 group-hover:text-accent transition-colors">
            {name}
          </h3>
          
          {/* Rating Section */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1" onClick={(e) => e.preventDefault()}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={(e) => handleRatingClick(star, e)}
                  className="focus:outline-none"
                  type="button"
                >
                  <Star
                    className={`h-4 w-4 transition-colors ${
                      star <= (userRating || Math.round(averageRating))
                        ? 'fill-accent text-accent'
                        : 'text-muted-foreground'
                    } hover:text-accent`}
                  />
                </button>
              ))}
            </div>
            {averageRating > 0 && (
              <span className="text-xs text-muted-foreground">
                ({averageRating.toFixed(1)}) {totalRatings > 0 && `(${totalRatings})`}
              </span>
            )}
          </div>
          
          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold">${price.toFixed(2)}</span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-auto">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 hover:bg-accent hover:text-accent-foreground transition-colors"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
          </div>

          {/* Order Now Button */}
          <Button 
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
            onClick={handleOrderNow}
          >
            Order Now
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
