import { useState, useEffect } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Product, ProductCategory, Season } from '@/types';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';

interface ProductFilterProps {
  products: Product[];
  onFilterChange: (filteredProducts: Product[]) => void;
}

export function ProductFilter({ products, onFilterChange }: ProductFilterProps) {
  const [selectedSeasons, setSelectedSeasons] = useState<Season[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);

  // Extract unique categories and seasons from products
  const categories = Array.from(
    new Set(products.map((product) => product.category))
  );

  const seasons = Array.from(
    new Set(products.flatMap((product) => product.seasons))
  );

  // Determine min and max price from products
  const minPrice = Math.min(...products.map((product) => product.price));
  const maxPrice = Math.max(...products.map((product) => product.price));

  useEffect(() => {
    // Initialize price range based on products
    setPriceRange([minPrice, maxPrice]);
  }, [minPrice, maxPrice]);

  useEffect(() => {
    let filteredProducts = [...products];

    // Filter by seasons
    if (selectedSeasons.length > 0) {
      filteredProducts = filteredProducts.filter((product) =>
        product.seasons.some((season) => selectedSeasons.includes(season as Season))
      );
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      filteredProducts = filteredProducts.filter((product) =>
        selectedCategories.includes(product.category as ProductCategory)
      );
    }

    // Filter by price range
    filteredProducts = filteredProducts.filter(
      (product) => product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    onFilterChange(filteredProducts);
  }, [selectedSeasons, selectedCategories, priceRange, products, onFilterChange]);

  const handleSeasonChange = (season: Season) => {
    setSelectedSeasons((prev) =>
      prev.includes(season)
        ? prev.filter((s) => s !== season)
        : [...prev, season]
    );
  };

  const handleCategoryChange = (category: ProductCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = parseFloat(e.target.value);
    setPriceRange((prev) => {
      const newRange = [...prev] as [number, number];
      newRange[index] = value;
      return newRange;
    });
  };

  const clearFilters = () => {
    setSelectedSeasons([]);
    setSelectedCategories([]);
    setPriceRange([minPrice, maxPrice]);
  };

  const hasActiveFilters = selectedSeasons.length > 0 || selectedCategories.length > 0 || 
    priceRange[0] > minPrice || priceRange[1] < maxPrice;

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Filters</h3>
        {hasActiveFilters && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearFilters}
            className="h-8 text-xs"
          >
            <XIcon className="mr-1 h-3 w-3" />
            Clear filters
          </Button>
        )}
      </div>
      
      <Separator />
      
      <Accordion type="multiple" defaultValue={["seasons", "categories", "price"]} className="w-full">
        <AccordionItem value="seasons">
          <AccordionTrigger>Seasons</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {seasons.map((season) => (
                <div key={season} className="flex items-center space-x-2">
                  <Checkbox
                    id={`season-${season}`}
                    checked={selectedSeasons.includes(season as Season)}
                    onCheckedChange={() => handleSeasonChange(season as Season)}
                  />
                  <label
                    htmlFor={`season-${season}`}
                    className="text-sm font-medium capitalize leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {season}
                  </label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="categories">
          <AccordionTrigger>Categories</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category}`}
                    checked={selectedCategories.includes(category as ProductCategory)}
                    onCheckedChange={() => handleCategoryChange(category as ProductCategory)}
                  />
                  <label
                    htmlFor={`category-${category}`}
                    className="text-sm font-medium capitalize leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {category.replace(/([A-Z])/g, ' $1').trim()}
                  </label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="price">
          <AccordionTrigger>Price Range</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span>
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  }).format(priceRange[0])}
                </span>
                <span>to</span>
                <span>
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  }).format(priceRange[1])}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="min-price" className="text-xs">Min Price</label>
                  <input
                    id="min-price"
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    step={5}
                    value={priceRange[0]}
                    onChange={(e) => handlePriceChange(e, 0)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label htmlFor="max-price" className="text-xs">Max Price</label>
                  <input
                    id="max-price"
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    step={5}
                    value={priceRange[1]}
                    onChange={(e) => handlePriceChange(e, 1)}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}