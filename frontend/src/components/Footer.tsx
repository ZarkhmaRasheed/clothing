import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-background via-secondary/50 to-background border-t border-border mt-16 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl"></div>
      
      <div className="relative container mx-auto px-4 py-16">
        {/* Newsletter Section */}
        <div className="text-center mb-16">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="h-6 w-6 text-accent" />
              <h2 className="text-3xl font-bold bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
                Stay Fashion Forward
              </h2>
              <Star className="h-6 w-6 text-accent" />
            </div>
            <p className="text-lg text-muted-foreground mb-8">
              Get exclusive access to new collections, special offers, and style tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 h-12 text-center sm:text-left"
              />
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground h-12 px-8">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold tracking-wider bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent mb-2">
                Mushaim Collection
              </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-accent to-accent/50 rounded-full"></div>
            </div>
            <p className="text-base text-muted-foreground leading-relaxed">
              Your premium destination for elegant and traditional fashion. 
              Quality craftsmanship meets timeless style in every piece we create.
            </p>
            <div className="flex gap-4">
              <a href="#" className="group p-3 rounded-full bg-card border border-border hover:border-accent hover:bg-accent/5 transition-all duration-300">
                <Facebook className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </a>
              <a href="#" className="group p-3 rounded-full bg-card border border-border hover:border-accent hover:bg-accent/5 transition-all duration-300">
                <Instagram className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </a>
              <a href="#" className="group p-3 rounded-full bg-card border border-border hover:border-accent hover:bg-accent/5 transition-all duration-300">
                <Twitter className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-bold text-2xl text-foreground relative">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-accent rounded-full"></div>
            </h4>
            <nav className="flex flex-col space-y-3">
              <Link to="/women" className="text-base text-muted-foreground hover:text-accent transition-colors group flex items-center">
                <ArrowRight className="h-5 w-5 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                Women's Collection
              </Link>
              <Link to="/men" className="text-base text-muted-foreground hover:text-accent transition-colors group flex items-center">
                <ArrowRight className="h-5 w-5 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                Men's Collection
              </Link>
              <Link to="/" className="text-base text-muted-foreground hover:text-accent transition-colors group flex items-center">
                <ArrowRight className="h-5 w-5 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                New Arrivals
              </Link>
              
            </nav>
          </div>

          {/* Customer Service */}
          <div className="space-y-6">
            <h4 className="font-bold text-2xl text-foreground relative">
              Customer Service
              <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-accent rounded-full"></div>
            </h4>
            <nav className="flex flex-col space-y-3">
              <Link to="/" className="text-base text-muted-foreground hover:text-accent transition-colors group flex items-center">
                <ArrowRight className="h-5 w-5 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                Contact Us
              </Link>
              <Link to="/" className="text-base text-muted-foreground hover:text-accent transition-colors group flex items-center">
                <ArrowRight className="h-5 w-5 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                Shipping Policy
              </Link>
              <Link to="/" className="text-base text-muted-foreground hover:text-accent transition-colors group flex items-center">
                <ArrowRight className="h-5 w-5 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                Returns & Exchange
              </Link>
              <Link to="/" className="text-base text-muted-foreground hover:text-accent transition-colors group flex items-center">
                <ArrowRight className="h-5 w-5 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                FAQs
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="font-bold text-2xl text-foreground relative">
              Contact Info
              <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-accent rounded-full"></div>
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-3 rounded-lg bg-card/50 border border-border/50 hover:border-accent/50 transition-colors">
                <MapPin className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                <span className="text-base text-muted-foreground">Awan Market Lahore , Punjab , Pakistan</span>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-lg bg-card/50 border border-border/50 hover:border-accent/50 transition-colors">
                <Phone className="h-6 w-6 text-accent flex-shrink-0" />
                <a href="tel:+1234567890" className="text-base text-muted-foreground hover:text-accent transition-colors">+92 3238809037</a>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-lg bg-card/50 border border-border/50 hover:border-accent/50 transition-colors">
                <Mail className="h-6 w-6 text-accent flex-shrink-0" />
                <a href="mailto:info@fashion.com" className="text-base text-muted-foreground hover:text-accent transition-colors">info@fashion.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 mt-16 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground flex items-center gap-2">
              © {new Date().getFullYear()} FASHION. All rights reserved. 
              <span className="hidden md:inline">Crafted with</span>
              <Heart className="h-4 w-4 text-accent" />
              <span className="hidden md:inline">and passion.</span>
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/" className="text-muted-foreground hover:text-accent transition-colors">Privacy Policy</Link>
              <Link to="/" className="text-muted-foreground hover:text-accent transition-colors">Terms of Service</Link>
              <Link to="/" className="text-muted-foreground hover:text-accent transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
