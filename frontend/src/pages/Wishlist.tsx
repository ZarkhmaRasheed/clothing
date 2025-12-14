import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Wishlist = () => {
  const { toast } = useToast();
  const [favorites, setFavorites] = useState([
    {
      id: "1",
      name: "Embroidered Maxi Dress - Elegant Evening Wear",
      price: 75.47,
      originalPrice: 150.99,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
      discount: 50,
      brand: "Luxury Collection"
    },
    {
      id: "3",
      name: "Traditional Embroidered Lehenga Set",
      price: 99.00,
      originalPrice: 167.99,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
      discount: 41,
      brand: "Heritage Style"
    },
    {
      id: "5",
      name: "Silk Anarkali Suit - Wedding Collection",
      price: 84.57,
      originalPrice: 105.99,
      image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80",
      discount: 20,
      brand: "Royal Fashion"
    }
  ]);

  const handleRemoveFromFavorites = (id: string) => {
    const product = favorites.find(f => f.id === id);
    setFavorites(favorites.filter(f => f.id !== id));
    toast({
      title: "Removed from Favourites",
      description: `${product?.name} has been removed from your favourites`,
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Favourites</h1>

        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground mb-4">Your wishlist is empty</p>
            <Link to="/women">
              <Button className="bg-accent hover:bg-accent/90">Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((product) => (
              <div key={product.id} className="relative group">
                <Link to={`/product/${product.id}`} className="block">
                  <div className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow">
                    {/* Product Image */}
                    <div className="relative h-80 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.discount && (
                        <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded text-sm font-semibold">
                          {product.discount}% OFF
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="p-4 space-y-2">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.brand}</p>
                      <h3 className="font-medium text-sm line-clamp-2">{product.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
                
                {/* Remove Button */}
                <Button
                  variant="destructive"
                  size="sm"
                  className="w-full mt-2"
                  onClick={() => handleRemoveFromFavorites(product.id)}
                >
                  <X className="h-4 w-4 mr-2" />
                  Remove from Favourites
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Wishlist;
