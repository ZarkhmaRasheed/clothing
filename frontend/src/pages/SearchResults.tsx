import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard, { type ProductCardProps } from "@/components/ProductCard";

// All products from all categories
const getAllProducts = () => {
  const womenProducts = [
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

  const menProducts = [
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

  return [...womenProducts, ...menProducts];
};

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchResults, setSearchResults] = useState(getAllProducts());

  useEffect(() => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const allProducts = getAllProducts();
    const filtered = allProducts.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      (product.brand && product.brand.toLowerCase().includes(query.toLowerCase()))
    );
    setSearchResults(filtered);
  }, [query]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {query ? `Search Results for "${query}"` : "Search Products"}
          </h1>
          <p className="text-muted-foreground">
            {searchResults.length > 0
              ? `Found ${searchResults.length} product${searchResults.length !== 1 ? 's' : ''}`
              : query
              ? "No products found matching your search."
              : "Enter a search term to find products."}
          </p>
        </div>

        {searchResults.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {searchResults.map((product) => {
              const cardProps: ProductCardProps = {
                id: product.id,
                name: product.name,
                price: product.price,
                originalPrice: product.originalPrice,
                image: product.image,
                discount: product.discount,
                brand: product.brand,
              };
              // @ts-expect-error - key is a React special prop, not part of component props
              return <ProductCard key={product.id} {...cardProps} />;
            })}
          </div>
        ) : query ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              Try searching for different keywords or browse our collections.
            </p>
          </div>
        ) : null}
      </div>

      <Footer />
    </div>
  );
};

export default SearchResults;

