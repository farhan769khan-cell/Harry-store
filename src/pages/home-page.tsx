import { Button } from '@/components/ui/button';
import { getFeaturedProducts, getNewArrivals } from '@/data/products';
import { ProductCard } from '@/components/ui/product-card';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 8);
  const newArrivals = getNewArrivals().slice(0, 4);

  const seasonLinks = [
    {
      season: 'spring',
      title: 'Spring Collection',
      description: 'Refresh your wardrobe with our light and breathable spring essentials',
      image: 'https://images.pexels.com/photos/5709661/pexels-photo-5709661.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      color: 'from-green-200/80 to-emerald-50/30',
    },
    {
      season: 'summer',
      title: 'Summer Collection',
      description: 'Beat the heat with our vibrant summer styles and breezy fabrics',
      image: 'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      color: 'from-amber-200/80 to-yellow-50/30',
    },
    {
      season: 'fall',
      title: 'Fall Collection',
      description: 'Embrace the changing colors with our cozy autumn selections',
      image: 'https://images.pexels.com/photos/3014853/pexels-photo-3014853.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      color: 'from-orange-200/80 to-red-50/30',
    },
    {
      season: 'winter',
      title: 'Winter Collection',
      description: 'Stay warm with our premium insulated and stylish winter essentials',
      image: 'https://images.pexels.com/photos/6778630/pexels-photo-6778630.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      color: 'from-blue-200/80 to-indigo-50/30',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1030946/pexels-photo-1030946.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Harry Store Fashion"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="container relative z-10 py-20 md:py-32 lg:py-40">
          <div className="max-w-lg">
            <motion.h1 
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Elevate Your Style<br />Every Season
            </motion.h1>
            <motion.p 
              className="mt-4 text-lg text-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Discover premium clothing for every season at Harry Store. 
              Quality fabrics, timeless designs, and unparalleled comfort.
            </motion.p>
            <motion.div 
              className="mt-8 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Button asChild size="lg">
                <Link to="/products">Shop Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-background/20 text-white border-white/20 hover:bg-background/40">
                <Link to="/about">Learn More</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Seasonal Collections */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Seasonal Collections</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {seasonLinks.map((item) => (
              <Link
                key={item.season}
                to={`/season/${item.season}`}
                className="group relative overflow-hidden rounded-lg"
              >
                <div className="absolute inset-0 z-10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${item.color} mix-blend-multiply`} />
                </div>
                <div className="relative z-20 flex flex-col justify-end h-full p-6 transition-all">
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/90">{item.description}</p>
                  <Button
                    variant="outline"
                    className="mt-4 self-start bg-background/20 border-background/20 text-white hover:bg-background/40"
                  >
                    Explore
                  </Button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <Button asChild variant="ghost">
              <Link to="/products">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals Banner */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">New Arrivals</h2>
            <Button asChild variant="ghost">
              <Link to="/products?filter=new">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="rounded-full bg-primary/10 p-4 mb-4">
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
                  className="h-6 w-6 text-primary"
                >
                  <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Premium Quality</h3>
              <p className="mt-2 text-muted-foreground">
                Crafted from the finest materials for comfort and durability.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="rounded-full bg-primary/10 p-4 mb-4">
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
                  className="h-6 w-6 text-primary"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Sustainable Fashion</h3>
              <p className="mt-2 text-muted-foreground">
                Eco-friendly practices and responsibly sourced materials.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="rounded-full bg-primary/10 p-4 mb-4">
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
                  className="h-6 w-6 text-primary"
                >
                  <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                  <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                  <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                  <circle cx="12" cy="20" r="1" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Free Shipping</h3>
              <p className="mt-2 text-muted-foreground">
                Fast and free shipping on all orders over $50.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold">Join Our Newsletter</h2>
            <p className="mt-4">
              Be the first to know about new collections, exclusive offers, and seasonal styling tips.
            </p>
            <div className="mt-6 w-full max-w-md">
              <div className="flex w-full max-w-md space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded px-4 py-2 border-primary-foreground/10 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/60"
                />
                <Button className="bg-background text-foreground hover:bg-background/90">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}