import { useState } from 'react';
import { useCart } from '@/contexts/cart-context';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Check, CreditCard, LockIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStep, setFormStep] = useState(0);
  
  // Form states
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
  });
  
  const [paymentInfo, setPaymentInfo] = useState({
    cardName: '',
    cardNumber: '',
    expMonth: '',
    expYear: '',
    cvv: '',
  });
  
  // Handle shipping form input changes
  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingInfo((prev) => ({ ...prev, [name]: value }));
  };
  
  // Handle payment form input changes
  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPaymentInfo((prev) => ({ ...prev, [name]: value }));
  };
  
  const continueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate shipping info
    if (
      !shippingInfo.firstName ||
      !shippingInfo.lastName ||
      !shippingInfo.email ||
      !shippingInfo.address ||
      !shippingInfo.city ||
      !shippingInfo.state ||
      !shippingInfo.zip
    ) {
      toast({
        title: 'Missing Information',
        description: 'Please fill out all required fields.',
        variant: 'destructive',
      });
      return;
    }
    
    setFormStep(1);
    window.scrollTo(0, 0);
  };
  
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation for payment info
    if (paymentMethod === 'credit-card') {
      if (
        !paymentInfo.cardName ||
        !paymentInfo.cardNumber ||
        !paymentInfo.expMonth ||
        !paymentInfo.expYear ||
        !paymentInfo.cvv
      ) {
        toast({
          title: 'Invalid Payment Details',
          description: 'Please check your payment information.',
          variant: 'destructive',
        });
        return;
      }
    }
    
    setIsSubmitting(true);
    
    // Simulate order processing
    setTimeout(() => {
      toast({
        title: 'Order Placed!',
        description: 'Thank you for your purchase.',
      });
      clearCart();
      navigate('/order-confirmation');
      setIsSubmitting(false);
    }, 1500);
  };
  
  if (items.length === 0) {
    return (
      <div className="container py-12 flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Your cart is empty</h2>
          <p className="mt-2 text-muted-foreground">
            Add some products to your cart before proceeding to checkout.
          </p>
          <Button asChild className="mt-4">
            <a href="/products">Continue Shopping</a>
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container py-8 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold mb-6">Checkout</h1>
          
          {/* Checkout steps */}
          <div className="mb-8">
            <ol className="flex items-center w-full text-sm font-medium text-center text-neutral-500 dark:text-neutral-400 sm:text-base">
              <li 
                className={`flex md:w-full items-center ${
                  formStep >= 0 ? 'text-primary dark:text-primary' : ''
                }`}
              >
                <span className="flex items-center justify-center w-8 h-8 mr-2 text-xs border rounded-full shrink-0 border-primary dark:border-primary">
                  {formStep > 0 ? <Check className="w-4 h-4" /> : 1}
                </span>
                Shipping
                <span className="hidden sm:inline-flex sm:ml-2">Information</span>
                <div className="flex-1 border-t border-gray-200 md:mx-6"></div>
              </li>
              <li 
                className={`flex md:w-full items-center ${
                  formStep >= 1 ? 'text-primary dark:text-primary' : ''
                }`}
              >
                <span className={`flex items-center justify-center w-8 h-8 mr-2 text-xs border rounded-full shrink-0 ${
                  formStep >= 1 ? 'border-primary dark:border-primary' : ''
                }`}>
                  2
                </span>
                Payment
                <div className="flex-1 border-t border-gray-200 md:mx-6"></div>
              </li>
              <li 
                className={`flex items-center ${
                  formStep >= 2 ? 'text-primary dark:text-primary' : ''
                }`}
              >
                <span className={`flex items-center justify-center w-8 h-8 mr-2 text-xs border rounded-full shrink-0 ${
                  formStep >= 2 ? 'border-primary dark:border-primary' : ''
                }`}>
                  3
                </span>
                Confirmation
              </li>
            </ol>
          </div>
          
          {formStep === 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <form onSubmit={continueToPayment}>
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold mb-4">Contact Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          value={shippingInfo.firstName}
                          onChange={handleShippingChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          value={shippingInfo.lastName}
                          onChange={handleShippingChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          name="email"
                          value={shippingInfo.email}
                          onChange={handleShippingChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          name="phone"
                          value={shippingInfo.phone}
                          onChange={handleShippingChange}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="address">Street Address *</Label>
                        <Input
                          id="address"
                          name="address"
                          value={shippingInfo.address}
                          onChange={handleShippingChange}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">City *</Label>
                          <Input
                            id="city"
                            name="city"
                            value={shippingInfo.city}
                            onChange={handleShippingChange}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="state">State/Province *</Label>
                          <Input
                            id="state"
                            name="state"
                            value={shippingInfo.state}
                            onChange={handleShippingChange}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="zip">ZIP/Postal Code *</Label>
                          <Input
                            id="zip"
                            name="zip"
                            value={shippingInfo.zip}
                            onChange={handleShippingChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="country">Country *</Label>
                        <Select
                          defaultValue={shippingInfo.country}
                          onValueChange={(value) =>
                            setShippingInfo({ ...shippingInfo, country: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select a country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="US">United States</SelectItem>
                            <SelectItem value="CA">Canada</SelectItem>
                            <SelectItem value="UK">United Kingdom</SelectItem>
                            <SelectItem value="AU">Australia</SelectItem>
                            <SelectItem value="DE">Germany</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h2 className="text-xl font-bold mb-4">Shipping Method</h2>
                    <RadioGroup defaultValue="standard">
                      <div className="flex items-center space-x-2 rounded-md border p-3">
                        <RadioGroupItem id="standard" value="standard" />
                        <Label htmlFor="standard" className="flex-1">
                          <div className="flex justify-between">
                            <span>Standard Shipping</span>
                            <span>Free</span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            Delivery in 3-5 business days
                          </span>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 rounded-md border p-3">
                        <RadioGroupItem id="express" value="express" />
                        <Label htmlFor="express" className="flex-1">
                          <div className="flex justify-between">
                            <span>Express Shipping</span>
                            <span>$9.99</span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            Delivery in 1-2 business days
                          </span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button type="submit" size="lg">
                      Continue to Payment
                    </Button>
                  </div>
                </div>
              </form>
            </motion.div>
          )}
          
          {formStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <form onSubmit={handlePlaceOrder}>
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold mb-4">Payment Method</h2>
                    <RadioGroup 
                      defaultValue="credit-card" 
                      value={paymentMethod}
                      onValueChange={setPaymentMethod}
                    >
                      <div className="flex items-center space-x-2 rounded-md border p-3">
                        <RadioGroupItem id="credit-card" value="credit-card" />
                        <Label htmlFor="credit-card" className="flex items-center space-x-2">
                          <CreditCard className="h-5 w-5" />
                          <span>Credit or Debit Card</span>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 rounded-md border p-3">
                        <RadioGroupItem id="paypal" value="paypal" />
                        <Label htmlFor="paypal" className="flex items-center space-x-2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            className="h-5 w-5 fill-[#003087]"
                          >
                            <path d="M20.067 8.478c.492.315.844.823.99 1.428.295 1.218-.114 2.554-1.026 3.483-.913.93-2.31 1.532-3.844 1.532h-.743c-.234 0-.442.15-.516.368l-.456 2.382a1.813 1.813 0 0 1-1.783 1.435H10.45a.618.618 0 0 1-.607-.507.603.603 0 0 1 .045-.265l.291-1.523h2.262c1.8 0 3.47-.72 4.607-2.033 1.137-1.313 1.671-2.995 1.344-4.485-.345-1.572-1.772-2.22-2.985-2.22H12.99c-.276 0-.54.112-.73.309a1.01 1.01 0 0 0-.24.758l1.806 9.364a.738.738 0 0 1-.702.881H7.11l-.427 2.25c-.033.172.05.346.201.425A.493.493 0 0 0 7.12 22h5.333a.96.96 0 0 0 .944-.762l.435-2.197c.152-.673.76-1.182 1.447-1.182h.744c1.76 0 3.415-.675 4.548-1.895 1.133-1.22 1.706-2.812 1.472-4.316-.068-.431-.223-.832-.448-1.192-.22-.353-.5-.653-.825-.89-.318-.23-.661-.41-1.017-.535-.361-.126-.737-.196-1.113-.196h-5.207l-.168.871h5.207c.69 0 1.36.24 1.589.738Z" />
                            <path d="m5.57 12.175.622-3.242a.738.738 0 0 1 .724-.591h6.43c.1 0 .196.014.29.042-1.143-.639-3.528-.565-5.012-.565H4.404a.617.617 0 0 0-.607.507.602.602 0 0 0 .045.265L5.2 15.791h3.5l.437-2.269H6.419a.878.878 0 0 1-.849-1.102v-.245Z" />
                          </svg>
                          <span>PayPal</span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                  
                  {paymentMethod === 'credit-card' && (
                    <>
                      <Separator />
                      
                      <div>
                        <h2 className="text-xl font-bold mb-4">Card Details</h2>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="cardName">Name on Card *</Label>
                            <Input
                              id="cardName"
                              name="cardName"
                              value={paymentInfo.cardName}
                              onChange={handlePaymentChange}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cardNumber">Card Number *</Label>
                            <div className="relative">
                              <Input
                                id="cardNumber"
                                name="cardNumber"
                                placeholder="1234 5678 9012 3456"
                                value={paymentInfo.cardNumber}
                                onChange={handlePaymentChange}
                                required
                              />
                              <LockIcon className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="expMonth">Month *</Label>
                              <Select
                                value={paymentInfo.expMonth}
                                onValueChange={(value) =>
                                  setPaymentInfo({ ...paymentInfo, expMonth: value })
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="MM" />
                                </SelectTrigger>
                                <SelectContent>
                                  {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                                    <SelectItem
                                      key={month}
                                      value={month.toString().padStart(2, '0')}
                                    >
                                      {month.toString().padStart(2, '0')}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="expYear">Year *</Label>
                              <Select
                                value={paymentInfo.expYear}
                                onValueChange={(value) =>
                                  setPaymentInfo({ ...paymentInfo, expYear: value })
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="YYYY" />
                                </SelectTrigger>
                                <SelectContent>
                                  {Array.from(
                                    { length: 10 },
                                    (_, i) => new Date().getFullYear() + i
                                  ).map((year) => (
                                    <SelectItem key={year} value={year.toString()}>
                                      {year}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2 col-span-2">
                              <Label htmlFor="cvv">Security Code (CVV) *</Label>
                              <div className="relative">
                                <Input
                                  id="cvv"
                                  name="cvv"
                                  placeholder="123"
                                  value={paymentInfo.cvv}
                                  onChange={handlePaymentChange}
                                  required
                                />
                                <LockIcon className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  
                  <Separator />
                  
                  <div>
                    <h2 className="text-xl font-bold mb-4">Billing Address</h2>
                    <div className="flex items-center space-x-2 rounded-md border p-3">
                      <input
                        type="checkbox"
                        id="same-address"
                        className="h-4 w-4 rounded border-gray-300"
                        defaultChecked
                      />
                      <Label htmlFor="same-address">
                        Same as shipping address
                      </Label>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setFormStep(0)}
                    >
                      Back
                    </Button>
                    <Button type="submit" size="lg" disabled={isSubmitting}>
                      {isSubmitting ? 'Processing...' : 'Place Order'}
                    </Button>
                  </div>
                </div>
              </form>
            </motion.div>
          )}
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-lg border bg-card p-6">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between text-base font-medium">
                      <h3 className="truncate">{item.product.name}</h3>
                      <p className="ml-4">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Qty {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <Separator className="my-4" />
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${(total * 0.08).toFixed(2)}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between text-base font-medium">
                <span>Total</span>
                <span>${(total + total * 0.08).toFixed(2)}</span>
              </div>
            </div>
            
            <div className="mt-6">
              <div className="rounded-md bg-muted p-4 text-sm">
                <p className="flex items-center">
                  <LockIcon className="mr-2 h-4 w-4" />
                  <span>
                    Your personal data will be used to process your order,
                    support your experience, and for other purposes described in
                    our privacy policy.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}