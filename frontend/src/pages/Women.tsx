import { useState } from "react";
import Navbar from "@/components/Navbar";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Women = () => {
  const allProducts = [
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
      id: "2",
      name: "Floral Print Maxi - Summer Collection",
      price: 83.23,
      originalPrice: 134.99,
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80",
      discount: 38,
      brand: "Fashion Elite"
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
      id: "4",
      name: "Designer Kurti with Palazzo",
      price: 77.71,
      originalPrice: 81.99,
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80",
      discount: 5,
      brand: "Modern Trends"
    },
    {
      id: "5",
      name: "Silk Anarkali Suit - Wedding Collection",
      price: 84.57,
      originalPrice: 105.99,
      image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80",
      discount: 20,
      brand: "Royal Fashion"
    },
    {
      id: "6",
      name: "Velvet Sharara Set - Party Wear",
      price: 78.46,
      originalPrice: 98.99,
      image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&q=80",
      discount: 20,
      brand: "Premium Choice"
    },
    {
      id: "7",
      name: "Traditional Saree with Blouse",
      price: 69.89,
      originalPrice: 82.99,
      image: "https://images.unsplash.com/photo-1610030469310-538fa1ad91a6?w=800&q=80",
      discount: 15,
      brand: "Ethnic Wear"
    },
    {
      id: "8",
      name: "Gown with Dupatta - Bridal Collection",
      price: 81.99,
      originalPrice: 81.99,
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80",
      brand: "Wedding Special"
    },
    {
      id: "9",
      name: "Cotton Kurti - Casual Wear",
      price: 45.00,
      originalPrice: 65.00,
      image: "https://images.unsplash.com/photo-1583744999100-cf0cbe3db1b2?w=800&q=80",
      discount: 30,
      brand: "Daily Comfort"
    },
    {
      id: "10",
      name: "Printed Gharara Set",
      price: 92.50,
      originalPrice: 120.00,
      image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&q=80",
      discount: 22,
      brand: "Festive Collection"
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
              <h1 className="text-2xl font-bold">Women's Collection</h1>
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

export default Women;
