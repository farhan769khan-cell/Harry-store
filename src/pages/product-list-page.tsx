import { useEffect, useState } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
import { Product, Season } from '@/types';
import { 
  allProducts, 
  getProductsBySeason, 
  getProductsByCategory 
} from '@/data/products';
import { ProductGrid } from '@/components/product-grid';
import { ProductFilter } from '@/components/product-filter';
import { Button } from '@/components/ui/button';
import { FilterIcon, Grid3x3, Rows3 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductListPage() {
  const [searchParams] = useSearchParams();
  const { category, season } = useParams<{ category?: string; season?: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');

  // Initialize products based on route parameters or search params
  useEffect(() => {
    let productList: Product[] = [];
    const filter = searchParams.get('filter');

    if (season) {
      productList = getProductsBySeason(season as Season);
    } else if (category) {
      productList = getProductsByCategory(category);
    } else if (filter === 'new') {
      productList = allProducts.filter(p => p.new);
    } else if (filter === 'featured') {
      productList = allProducts.filter(p => p.featured);
    } else {
      productList = [...allProducts];
    }

    setProducts(productList);
    setFilteredProducts(productList);
  }, [season, category, searchParams]);

  // Get page title based on parameters
  const getPageTitle = () => {
    if (season) {
      return `${season.charAt(0).toUpperCase() + season.slice(1)} Collection`;
    } 
    if (category) {
      return `${category.charAt(0).toUpperCase() + category.slice(1)}`;
    }
    if (searchParams.get('filter') === 'new') {
      return 'New Arrivals';
    }
    if (searchParams.get('filter') === 'featured') {
      return 'Featured Products';
    }
    return 'All Products';
  };

  // Toggle filter sidebar on mobile
  const toggleFilter = () => {
    setIsFilterVisible(!isFilterVisible);
  };

  return (
    <div className="container py-8">
      <div className="flex items-center justify-between mb-6">
        <motion.h1 
          className="text-3xl font-bold"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {getPageTitle()}
        </motion.h1>
        
        <div className="flex items-center space-x-2">
          <Button 
            variant="outline" 
            size="sm"
            className="md:hidden"
            onClick={toggleFilter}
          >
            <FilterIcon className="h-4 w-4 mr-2" />
            Filter
          </Button>
          
          <div className="hidden md:flex items-center rounded-md border">
            <Button
              variant="ghost"
              size="sm"
              className={`rounded-none ${layoutMode === 'grid' ? 'bg-muted' : ''}`}
              onClick={() => setLayoutMode('grid')}
            >
              <Grid3x3 className="h-4 w-4" />
              <span className="sr-only">Grid view</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={`rounded-none ${layoutMode === 'list' ? 'bg-muted' : ''}`}
              onClick={() => setLayoutMode('list')}
            >
              <Rows3 className="h-4 w-4" />
              <span className="sr-only">List view</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Mobile filter sidebar */}
        <motion.div 
          className={`fixed inset-0 z-50 bg-background md:hidden ${isFilterVisible ? 'block' : 'hidden'}`}
          initial={{ x: '-100%' }}
          animate={{ x: isFilterVisible ? 0 : '-100%' }}
          transition={{ duration: 0.3 }}
        >
          <div className="h-full overflow-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">Filters</h2>
              <Button variant="ghost" size="sm" onClick={toggleFilter}>
                <span>✕</span>
              </Button>
            </div>
            <ProductFilter 
              products={products}
              onFilterChange={setFilteredProducts}
            />
            <div className="mt-8">
              <Button className="w-full" onClick={toggleFilter}>
                Apply Filters
              </Button>
            </div>
          </div>
        </motion.div>
        
        {/* Desktop sidebar */}
        <div className="hidden md:block">
          <ProductFilter 
            products={products}
            onFilterChange={setFilteredProducts}
          />
        </div>
        
        {/* Product grid */}
        <div className="md:col-span-3">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <ProductGrid
              products={filteredProducts}
              className={layoutMode === 'list' ? 'grid-cols-1 gap-y-4' : undefined}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}