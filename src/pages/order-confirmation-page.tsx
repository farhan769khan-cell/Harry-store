import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Check, PackageCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function OrderConfirmationPage() {
  const orderId = `HS-${Math.floor(100000 + Math.random() * 900000)}`;
  const orderDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  
  return (
    <div className="container py-12 max-w-3xl mx-auto">
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="inline-flex items-center justify-center rounded-full bg-green-100 p-4 mb-4">
          <Check className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold">Thank You for Your Order!</h1>
        <p className="mt-2 text-muted-foreground">
          Your order has been confirmed and is being processed.
        </p>
      </motion.div>
      
      <motion.div 
        className="rounded-lg border bg-card p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold">Order Information</h2>
            <p className="text-sm text-muted-foreground">
              Please keep this information for your records.
            </p>
          </div>
          <PackageCheck className="h-6 w-6 text-primary" />
        </div>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Order Number</p>
              <p className="font-medium">{orderId}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date Placed</p>
              <p className="font-medium">{orderDate}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Payment Method</p>
              <p className="font-medium">Credit Card (Ending in 1234)</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Shipping Method</p>
              <p className="font-medium">Standard Shipping (3-5 business days)</p>
            </div>
          </div>
          
          <div className="pt-4 border-t">
            <h3 className="font-medium mb-2">Shipping Address</h3>
            <address className="not-italic text-muted-foreground">
              James Smith<br />
              123 Main Street<br />
              Anytown, ST 12345<br />
              United States
            </address>
          </div>
        </div>
      </motion.div>
      
      <motion.div 
        className="rounded-lg border bg-card p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2 className="text-xl font-bold mb-4">What's Next?</h2>
        <ul className="space-y-3">
          <li className="flex items-start">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground mr-2 mt-0.5">
              1
            </span>
            <div>
              <p className="font-medium">Order Processing</p>
              <p className="text-sm text-muted-foreground">
                Your order is being prepared and packed with care.
              </p>
            </div>
          </li>
          <li className="flex items-start">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground mr-2 mt-0.5">
              2
            </span>
            <div>
              <p className="font-medium">Shipping Confirmation</p>
              <p className="text-sm text-muted-foreground">
                You'll receive an email with tracking information once your order ships.
              </p>
            </div>
          </li>
          <li className="flex items-start">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground mr-2 mt-0.5">
              3
            </span>
            <div>
              <p className="font-medium">Delivery</p>
              <p className="text-sm text-muted-foreground">
                Your package will arrive within the estimated delivery timeframe.
              </p>
            </div>
          </li>
        </ul>
      </motion.div>
      
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="space-x-4">
          <Button asChild size="lg">
            <Link to="/products">Continue Shopping</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/">Return to Home</Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}