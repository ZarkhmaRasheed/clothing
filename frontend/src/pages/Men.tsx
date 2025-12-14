import { useState } from "react";
import Navbar from "@/components/Navbar";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Men = () => {
  const allProducts = [
    {
      id: "m1",
      name: "Premium Kurta Shalwar - Formal Wear",
      price: 65.00,
      originalPrice: 95.00,
      image: "https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=800&q=80",
      discount: 31,
      brand: "Gentleman's Choice"
    },
    {
      id: "m2",
      name: "Embroidered Sherwani - Wedding Collection",
      price: 150.00,
      originalPrice: 250.00,
      image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
      discount: 40,
      brand: "Royal Attire"
    },
    {
      id: "m3",
      name: "Cotton Kurta Pajama Set",
      price: 45.00,
      originalPrice: 65.00,
      image: "https://images.unsplash.com/photo-1626497764746-6dc36546d8d4?w=800&q=80",
      discount: 30,
      brand: "Comfort Wear"
    },
    {
      id: "m4",
      name: "Designer Waistcoat with Kurta",
      price: 85.00,
      originalPrice: 120.00,
      image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80",
      discount: 29,
      brand: "Elite Fashion"
    },
    {
      id: "m5",
      name: "Pathani Suit - Casual Wear",
      price: 55.00,
      originalPrice: 75.00,
      image: "https://images.unsplash.com/photo-1622519407650-3df9883f76e6?w=800&q=80",
      discount: 26,
      brand: "Traditional Style"
    },
    {
      id: "m6",
      name: "Silk Kurta - Festive Collection",
      price: 75.00,
      originalPrice: 100.00,
      image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=800&q=80",
      discount: 25,
      brand: "Luxury Line"
    },
    {
      id: "m7",
      name: "Achkan Sherwani - Premium Quality",
      price: 180.00,
      originalPrice: 280.00,
      image: "https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=800&q=80",
      discount: 35,
      brand: "Heritage Collection"
    },
    {
      id: "m8",
      name: "Linen Kurta - Summer Special",
      price: 42.00,
      originalPrice: 60.00,
      image: "https://images.unsplash.com/photo-1598522325074-042db73aa4e6?w=800&q=80",
      discount: 30,
      brand: "Cool Comfort"
    }
  ];

  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  const handleApplyFilters = (filters: any) => {
    let filtered = [...allProducts];

    // Filter by categories
    if (filters.categories && filters.categories.length > 0) {
      filtered = filtered.filter(product => 
        filters.categories.some((cat: string) => 
          product.name.toLowerCase().includes(cat.toLowerCase())
        )
      );
    }

    // Filter by price range
    if (filters.priceRange) {
      filtered = filtered.filter(product => 
        product.price >= filters.priceRange[0] && 
        product.price <= filters.priceRange[1]
      );
    }

    setFilteredProducts(filtered);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar onApplyFilters={handleApplyFilters} />
        </div>
        
        <main className="flex-1 px-4 py-8 overflow-y-auto">
          <div className="container mx-auto">
            {/* Mobile Filter Button */}
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-2xl font-bold">Men's Collection</h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[350px]">
                  <div className="py-4">
                    <h2 className="text-lg font-semibold mb-4">Filter Products</h2>
                    <FilterSidebar onApplyFilters={handleApplyFilters} />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            
            {filteredProducts.length === 0 ? (
              <p className="text-center text-muted-foreground py-12">No products found matching your filters.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Men;
