import { useCart } from '@/contexts/cart-context';
import { ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { motion, AnimatePresence } from 'framer-motion';

export function CartSheet() {
  const { items, removeFromCart, updateQuantity, total, itemCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  // Close sheet when there are no items
  useEffect(() => {
    if (items.length === 0 && isOpen) {
      const timer = setTimeout(() => {
        setIsOpen(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [items.length, isOpen]);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button 
          variant="outline" 
          size="icon" 
          className="relative"
          aria-label="Open cart"
        >
          <ShoppingCart className="h-4 w-4" />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              {itemCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader className="px-1">
          <SheetTitle>Your Cart ({itemCount})</SheetTitle>
        </SheetHeader>
        
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center space-y-4">
            <ShoppingCart className="h-12 w-12 text-muted-foreground/50" />
            <div className="text-xl font-medium">Your cart is empty</div>
            <Button asChild onClick={() => setIsOpen(false)}>
              <Link to="/products">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-auto py-4">
              <ul className="space-y-5">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.li
                      key={item.product.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="flex gap-4">
                        <div className="h-20 w-20 rounded-md border overflow-hidden flex-shrink-0">
                          <img
                            src={item.product.images[0] || 'https://placehold.co/100x100'}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <h4 className="font-medium leading-tight">
                              <Link
                                to={`/products/${item.product.id}`}
                                onClick={() => setIsOpen(false)}
                                className="hover:underline"
                              >
                                {item.product.name}
                              </Link>
                            </h4>
                            <p className="text-xs text-muted-foreground">
                              {item.product.colors[0]?.name && `Color: ${item.product.colors[0].name}`}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                disabled={item.quantity <= 1}
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              >
                                <span>-</span>
                              </Button>
                              <span className="text-sm w-6 text-center">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              >
                                <span>+</span>
                              </Button>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-medium">
                                ${(item.product.price * item.quantity).toFixed(2)}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-muted-foreground hover:text-destructive"
                                onClick={() => removeFromCart(item.product.id)}
                              >
                                <span className="sr-only">Remove</span>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="h-4 w-4"
                                >
                                  <path d="M18 6 6 18" />
                                  <path d="m6 6 12 12" />
                                </svg>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <Separator className="mt-4" />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
            <SheetFooter className="flex flex-col gap-4 sm:gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-muted-foreground">Calculated at checkout</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between font-medium">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="grid gap-2">
                <Button asChild onClick={() => setIsOpen(false)}>
                  <Link to="/checkout">Checkout</Link>
                </Button>
                <Button variant="outline" asChild onClick={() => setIsOpen(false)}>
                  <Link to="/products">Continue Shopping</Link>
                </Button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}