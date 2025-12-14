import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard, { type ProductCardProps } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Index = () => {
  // Featured products for homepage
  const featuredProducts = [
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
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/60"></div>
        </div>
        
        {/* Content */}
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Decorative Elements */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-white"></div>
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-white"></div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-white leading-tight text-center">
              WELCOME TO MUSHAIM COLLECTION
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-2xl mx-auto leading-relaxed">
              Established by Chaudhury Arslan Rasheed Sethi.
            </p>
            
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <div className="w-16 h-0.5 bg-gradient-to-r from-white to-transparent"></div>
            </div>
            
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
              Our vision is to provide stylish, high-quality clothing for every occasion.Our journey began with a simple idea: to create a clothing store that feels like a friend helping you choose your best look.We are dedicated to offering you not just clothes, but confidence.
            </p>
            
            <div className="flex gap-6 justify-center flex-wrap mb-8">
              <Link to="/women">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground h-14 px-10 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  Shop Women
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/men">
                <Button variant="outline" className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground h-14 px-10 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  Shop Men
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Button>
              </Link>
            </div>
            
            {/* Bottom Decorative Elements */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-white"></div>
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-white"></div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="w-full mx-auto px-2 sm:px-4 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Collection</h2>
              <p className="text-muted-foreground">Handpicked styles just for you</p>
            </div>
            <Link to="/women">
              <Button variant="outline" className="hover:border-accent hover:text-accent">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => {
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
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-secondary/30">
        <div className="w-full mx-auto px-2 sm:px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Link to="/women" className="group">
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-border bg-card">
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80"
                  alt="Women's Collection"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div>
                    <h3 className="text-white text-3xl font-bold mb-2">Women's Collection</h3>
                    <p className="text-white/90">Explore elegant designs</p>
                  </div>
                </div>
              </div>
            </Link>
            <Link to="/men" className="group">
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-border bg-card">
                <img
                  src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1200&q=80"
                  alt="Men's Collection"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div>
                    <h3 className="text-white text-3xl font-bold mb-2">Men's Collection</h3>
                    <p className="text-white/90">Discover refined style</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
