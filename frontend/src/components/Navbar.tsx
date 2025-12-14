import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, Heart, User, Menu, LogOut, Package } from "lucide-react";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useUser } from "@/contexts/UserContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [activeIcon, setActiveIcon] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { user, isLoggedIn, logout } = useUser();

  const categoryLinks = [
    { to: "/", label: "Home" },
    { to: "/women", label: "Women" },
    { to: "/men", label: "Men" },
    { to: "/", label: "New Arrivals" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-3xl md:text-4xl font-bold tracking-wider hover:text-accent transition-colors"
          >
            MUSHAIM COLLECTION
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-muted-foreground pointer-events-none" />
              <Input
                type="search"
                placeholder="Search fashion..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-16 h-12 bg-background text-lg placeholder:text-lg"
              />
            </div>
          </form>

          {/* Icons - Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 h-12 px-4 hover:text-accent hover:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 active:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-accent"
                  >
                    <User className="h-6 w-6" />
                    <span className="text-lg font-semibold">{user?.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/orders" className="flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      My Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-red-600">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                to="/login"
                className={`flex items-center gap-2 transition-colors h-11 px-3 ${
                  activeIcon === 'login' ? 'text-accent' : 'hover:text-accent'
                }`}
                onMouseEnter={() => setActiveIcon('login')}
                onMouseLeave={() => setActiveIcon(null)}
              >
                <User className="h-6 w-6" />
                <span className="text-lg font-semibold">Login</span>
              </Link>
            )}

            <Link
              to="/cart"
              className={`flex items-center gap-2 transition-colors h-11 px-3 ${
                activeIcon === 'cart' ? 'text-accent' : 'hover:text-accent'
              }`}
              onMouseEnter={() => setActiveIcon('cart')}
              onMouseLeave={() => setActiveIcon(null)}
            >
              <ShoppingCart className="h-6 w-6" />
              <span className="text-lg font-semibold">Cart</span>
            </Link>

            <Link
              to="/wishlist"
              className={`flex items-center gap-2 transition-colors h-11 px-3 ${
                activeIcon === 'wishlist' ? 'text-accent' : 'hover:text-accent'
              }`}
              onMouseEnter={() => setActiveIcon('wishlist')}
              onMouseLeave={() => setActiveIcon(null)}
            >
              <Heart className="h-6 w-6" />
              <span className="text-lg font-semibold">Favourite</span>
            </Link>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-accent/10">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] sm:w-[320px]">
                <div className="flex flex-col h-full">
                  {/* Logo in mobile menu */}
                  <div className="flex items-center justify-between py-4 border-b">
                    <Link to="/" className="text-xl font-bold tracking-wider">
                      FASHION
                    </Link>
                  </div>
                  
                  <nav className="flex flex-col gap-6 mt-6 flex-1">
                    {/* Mobile Category Links */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg text-foreground">Categories</h3>
                      {categoryLinks.map((link) => (
                        <Link
                          key={link.label}
                          to={link.to}
                          className="block text-base hover:text-accent transition-colors py-2 px-2 rounded-md hover:bg-accent/5"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>

                    {/* Mobile Action Links */}
                    <div className="space-y-3 border-t pt-6 mt-auto">
                      <h3 className="font-semibold text-lg text-foreground">Account</h3>
                      {isLoggedIn ? (
                        <>
                          <div className="px-2 py-2 bg-muted/50 rounded-md">
                            <p className="text-sm font-medium">{user?.name}</p>
                            <p className="text-xs text-muted-foreground">{user?.email}</p>
                          </div>
                          <Link to="/orders" className="flex items-center gap-3 py-2 px-2 hover:text-accent transition-colors rounded-md hover:bg-accent/5">
                            <Package className="h-5 w-5" />
                            <span>My Orders</span>
                          </Link>
                          <button 
                            onClick={logout}
                            className="flex items-center gap-3 py-2 px-2 hover:text-red-600 transition-colors w-full text-left rounded-md hover:bg-red-50"
                          >
                            <LogOut className="h-5 w-5" />
                            <span>Logout</span>
                          </button>
                        </>
                      ) : (
                        <Link to="/login" className="flex items-center gap-3 py-2 px-2 hover:text-accent transition-colors rounded-md hover:bg-accent/5">
                          <User className="h-5 w-5" />
                          <span>Login</span>
                        </Link>
                      )}
                      <Link to="/cart" className="flex items-center gap-3 py-2 px-2 hover:text-accent transition-colors rounded-md hover:bg-accent/5">
                        <ShoppingCart className="h-5 w-5" />
                        <span>Cart</span>
                      </Link>
                      <Link to="/wishlist" className="flex items-center gap-3 py-2 px-2 hover:text-accent transition-colors rounded-md hover:bg-accent/5">
                        <Heart className="h-5 w-5" />
                        <span>Favourite</span>
                      </Link>
                    </div>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Category Navigation - Desktop */}
        <div className="hidden md:flex items-center gap-8 py-3 border-t border-border">
          {categoryLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-lg font-semibold hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;