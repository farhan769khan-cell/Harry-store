import { Product } from '@/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  className?: string;
  showBadges?: boolean;
}

export function ProductCard({ 
  product, 
  className,
  showBadges = true 
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { id, name, price, originalPrice, images, featured, new: isNew } = product;
  
  const displayImage = images && images.length > 0 
    ? images[0] 
    : 'https://placehold.co/400x500/e2e8f0/64748b?text=No+Image';
  
  const secondImage = images && images.length > 1 
    ? images[1] 
    : displayImage;

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);

  const formattedOriginalPrice = originalPrice 
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(originalPrice)
    : null;

  return (
    <Link to={`/products/${id}`}>
      <motion.div
        className={cn("group overflow-hidden transition-all duration-300", className)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="border-transparent bg-transparent transition-all duration-300 group-hover:border-border">
          <CardContent className="p-0 relative">
            <div className="relative w-full overflow-hidden rounded-lg">
              <AspectRatio ratio={3/4} className="bg-muted">
                <div className="absolute inset-0 z-10">
                  <img
                    src={isHovered && secondImage !== displayImage ? secondImage : displayImage}
                    alt={name}
                    className={cn(
                      "h-full w-full object-cover transition-all duration-300",
                      secondImage !== displayImage && "group-hover:opacity-100",
                    )}
                  />
                </div>
              </AspectRatio>
              
              {showBadges && (
                <div className="absolute left-2 top-2 z-20 flex flex-col gap-1">
                  {isNew && (
                    <Badge variant="default" className="bg-blue-500 hover:bg-blue-600">New</Badge>
                  )}
                  {featured && (
                    <Badge variant="default" className="bg-amber-500 hover:bg-amber-600">Featured</Badge>
                  )}
                  {originalPrice && (
                    <Badge variant="default" className="bg-green-500 hover:bg-green-600">Sale</Badge>
                  )}
                </div>
              )}
            </div>
            
            <div className="pt-3 pb-2 px-1">
              <div className="text-sm font-medium text-primary truncate">{name}</div>
              <div className="flex items-center pt-1">
                <span className="font-medium">{formattedPrice}</span>
                {formattedOriginalPrice && (
                  <span className="ml-2 text-sm text-muted-foreground line-through">
                    {formattedOriginalPrice}
                  </span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Link>
  );
}