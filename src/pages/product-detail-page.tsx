import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '@/contexts/cart-context';
import { getProductById, allProducts } from '@/data/products';
import { Product, Size } from '@/types';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { ProductCard } from '@/components/ui/product-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, ShoppingCart, Star, Truck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [selectedSize, setSelectedSize] = useState<Size | undefined>(undefined);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState('');
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    if (id) {
      const foundProduct = getProductById(id);
      
      if (foundProduct) {
        setProduct(foundProduct);
        setMainImage(foundProduct.images[0] || '');
        
        // Reset selections when product changes
        setSelectedSize(undefined);
        setSelectedColor(undefined);
        setQuantity(1);
        
        // Find related products (same category, different product)
        const related = allProducts
          .filter(p => 
            p.category === foundProduct.category && 
            p.id !== foundProduct.id
          )
          .slice(0, 4);
          
        setRelatedProducts(related);
      }
    }
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        variant: "destructive",
      });
      return;
    }
    
    if (product.colors.length > 0 && !selectedColor) {
      toast({
        title: "Please select a color",
        variant: "destructive",
      });
      return;
    }
    
    addToCart(product, quantity);
    
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  if (!product) {
    return (
      <div className="container py-12 flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Product not found</h2>
          <p className="mt-2 text-muted-foreground">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild className="mt-4">
            <Link to="/products">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <motion.div 
            className="overflow-hidden rounded-lg border"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <AspectRatio ratio={3/4}>
              <img 
                src={mainImage}
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
            </AspectRatio>
          </motion.div>
          
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <div 
                key={index}
                className={`overflow-hidden rounded border cursor-pointer transition ${
                  mainImage === image ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setMainImage(image)}
              >
                <AspectRatio ratio={1}>
                  <img
                    src={image}
                    alt={`${product.name} - View ${index + 1}`}
                    className="h-full w-full object-cover object-center"
                  />
                </AspectRatio>
              </div>
            ))}
          </div>
        </div>
        
        {/* Product Details */}
        <div className="space-y-6">
          <motion.div
            className="space-y-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <div className="flex flex-wrap gap-2">
              {product.seasons.map((season) => (
                <Link key={season} to={`/season/${season}`}>
                  <Badge variant="outline" className="capitalize">
                    {season}
                  </Badge>
                </Link>
              ))}
              <Link to={`/category/${product.category}`}>
                <Badge variant="outline" className="capitalize">
                  {product.category}
                </Badge>
              </Link>
              {product.new && (
                <Badge className="bg-blue-500 hover:bg-blue-600">New</Badge>
              )}
              {product.featured && (
                <Badge className="bg-amber-500 hover:bg-amber-600">Featured</Badge>
              )}
            </div>
            
            <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {Array(5).fill(null).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating || 0)
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-muted text-muted'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>
            
            <div className="flex items-baseline space-x-2 mt-2">
              <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              {product.originalPrice && (
                <Badge variant="outline" className="text-green-600 border-green-600">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </Badge>
              )}
            </div>
            
            <p className="text-muted-foreground">{product.description}</p>
          </motion.div>
          
          <Separator />
          
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            {/* Color Selection */}
            {product.colors.length > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Color</span>
                  {selectedColor && (
                    <span className="text-muted-foreground">
                      {product.colors.find(c => c.hex === selectedColor)?.name || selectedColor}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.hex}
                      type="button"
                      className={`h-8 w-8 rounded-full border p-0.5 ${
                        selectedColor === color.hex
                          ? 'ring-2 ring-primary ring-offset-2'
                          : ''
                      }`}
                      onClick={() => setSelectedColor(color.hex)}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      <span className="sr-only">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Size Selection */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Size</span>
                {selectedSize && (
                  <span className="text-muted-foreground">{selectedSize}</span>
                )}
              </div>
              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`rounded border px-3 py-1 text-sm ${
                      selectedSize === size
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-input hover:bg-accent'
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Quantity Selection */}
            <div className="space-y-2">
              <span className="font-medium">Quantity</span>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <span>-</span>
                </Button>
                <span className="w-8 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <span>+</span>
                </Button>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button className="flex-1" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
              </Button>
              <Button variant="outline" size="icon">
                <Heart className="h-4 w-4" />
                <span className="sr-only">Add to Wishlist</span>
              </Button>
            </div>
            
            <div className="rounded-lg bg-muted/50 p-4 text-sm">
              <div className="flex items-center space-x-2">
                <Truck className="h-4 w-4" />
                <span>Free shipping for orders over $50</span>
              </div>
            </div>
          </motion.div>
          
          <Separator />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Tabs defaultValue="details">
              <TabsList className="w-full">
                <TabsTrigger value="details" className="flex-1">Details</TabsTrigger>
                <TabsTrigger value="shipping" className="flex-1">Shipping & Returns</TabsTrigger>
                <TabsTrigger value="care" className="flex-1">Care Instructions</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="pt-4 text-sm text-muted-foreground">
                <ul className="space-y-2 list-disc list-inside">
                  <li>Material: 100% Premium Cotton</li>
                  <li>Fit: Regular fit</li>
                  <li>Made in USA</li>
                  <li>Model is 6'1" and wearing size L</li>
                </ul>
              </TabsContent>
              <TabsContent value="shipping" className="pt-4 text-sm text-muted-foreground">
                <ul className="space-y-2 list-disc list-inside">
                  <li>Free standard shipping on all orders over $50</li>
                  <li>Standard delivery: 3-5 business days</li>
                  <li>Express delivery: 1-2 business days</li>
                  <li>Free returns within 30 days</li>
                </ul>
              </TabsContent>
              <TabsContent value="care" className="pt-4 text-sm text-muted-foreground">
                <ul className="space-y-2 list-disc list-inside">
                  <li>Machine wash cold with similar colors</li>
                  <li>Do not bleach</li>
                  <li>Tumble dry low</li>
                  <li>Iron on low heat if needed</li>
                </ul>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
      
      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}