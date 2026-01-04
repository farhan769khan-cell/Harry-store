import { Outlet } from 'react-router-dom';
import { MainNav } from '@/components/main-nav';
import { CartSheet } from '@/components/cart-sheet';
import { ModeToggle } from '@/components/mode-toggle';
import { Search, User, ShirtIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

function RootLayout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      <header 
        className={cn(
          "sticky top-0 z-50 w-full backdrop-blur transition-all duration-200", 
          isScrolled 
            ? "bg-background/90 border-b shadow-sm" 
            : "bg-background/50"
        )}
      >
        <div className="container flex h-16 items-center justify-between">
          <div className="hidden md:flex md:items-center">
            <Link to="/" className="mr-6 flex items-center space-x-2">
              <ShirtIcon className="h-6 w-6" />
              <span className="font-bold text-xl">Harry Store</span>
            </Link>
            <MainNav />
          </div>
          
          <div className="flex md:hidden">
            <Link to="/" className="flex items-center space-x-2">
              <ShirtIcon className="h-6 w-6" />
              <span className="font-bold text-xl">Harry Store</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            <form className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full pl-8 rounded-full bg-background"
              />
            </form>
            <Button variant="ghost" size="icon">
              <User className="h-4 w-4" />
            </Button>
            <ModeToggle />
            <CartSheet />
          </div>
          
          <div className="flex items-center md:hidden space-x-1">
            <ModeToggle />
            <CartSheet />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="sr-only">Toggle menu</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={cn(
                  "h-5 w-5 transition-all",
                  isMobileMenuOpen && "rotate-90"
                )}
              >
                {isMobileMenuOpen ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </>
                ) : (
                  <>
                    <path d="M4 6h16" />
                    <path d="M4 12h16" />
                    <path d="M4 18h16" />
                  </>
                )}
              </svg>
            </Button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t">
            <div className="container py-2">
              <form className="relative mb-2">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
                  className="w-full pl-8"
                />
              </form>
              <nav className="grid gap-1">
                <Link
                  to="/"
                  className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  All Products
                </Link>
                <div className="px-3 py-1 text-xs text-muted-foreground">Seasons</div>
                <Link
                  to="/season/spring"
                  className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Spring Collection
                </Link>
                <Link
                  to="/season/summer"
                  className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Summer Collection
                </Link>
                <Link
                  to="/season/fall"
                  className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Fall Collection
                </Link>
                <Link
                  to="/season/winter"
                  className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Winter Collection
                </Link>
                <Link
                  to="/about"
                  className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </Link>
              </nav>
            </div>
          </div>
        )}
      </header>
      
      <main className="flex-1">
        <Outlet />
      </main>
      
      <footer className="w-full border-t bg-muted/20 py-8">
        <div className="container grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4 lg:col-span-5">
            <div className="flex items-center space-x-2">
              <ShirtIcon className="h-6 w-6" />
              <span className="text-lg font-bold">Harry Store</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground max-w-md">
              Harry Store offers premium seasonal clothing crafted with quality fabrics and timeless designs. 
              Elevate your wardrobe with our curated collections.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-sm font-medium">Shop</h4>
            <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/products" className="hover:text-foreground">All Products</Link>
              </li>
              <li>
                <Link to="/category/shirts" className="hover:text-foreground">Shirts</Link>
              </li>
              <li>
                <Link to="/category/pants" className="hover:text-foreground">Pants</Link>
              </li>
              <li>
                <Link to="/category/accessories" className="hover:text-foreground">Accessories</Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-sm font-medium">Seasons</h4>
            <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/season/spring" className="hover:text-foreground">Spring</Link>
              </li>
              <li>
                <Link to="/season/summer" className="hover:text-foreground">Summer</Link>
              </li>
              <li>
                <Link to="/season/fall" className="hover:text-foreground">Fall</Link>
              </li>
              <li>
                <Link to="/season/winter" className="hover:text-foreground">Winter</Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-sm font-medium">Company</h4>
            <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/about" className="hover:text-foreground">About</Link>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">Careers</a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">Press</a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">Contact</a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-sm font-medium">Legal</h4>
            <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground">Terms</a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">Privacy</a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">Cookies</a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">Licenses</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="container mt-8 border-t pt-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Harry Store. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default RootLayout;