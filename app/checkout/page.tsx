"use client";

import { useState } from "react";
import { useCartStore } from "@/src/store/cartStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Check, CreditCard, Truck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type CheckoutStep = "shipping" | "payment" | "confirmation";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getCart, clearCart } = useCartStore();
  const cart = getCart();
  const [step, setStep] = useState<CheckoutStep>("shipping");
  const [isProcessing, setIsProcessing] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
  });

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Cart is Empty
          </h1>
          <p className="text-muted-foreground mb-8">
            You need to add items to proceed with checkout.
          </p>
          <Link href="/menu">
            <Button className="bg-primary hover:bg-accent text-white">
              Back to Menu
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNextStep = () => {
    if (step === "shipping") {
      setStep("payment");
    } else if (step === "payment") {
      setIsProcessing(true);
      // Simulate payment processing
      setTimeout(() => {
        setStep("confirmation");
        setIsProcessing(false);
        // Clear cart after successful order
        clearCart();
      }, 2000);
    }
  };

  const isShippingValid =
    formData.firstName &&
    formData.lastName &&
    formData.email &&
    formData.phone &&
    formData.address &&
    formData.city &&
    formData.zipCode;

  const isPaymentValid =
    formData.cardNumber.length === 16 &&
    formData.cardExpiry &&
    formData.cardCvc.length === 3;

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground mb-12">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-lg p-6 sm:p-8 shadow-sm"
            >
              {step === "shipping" && (
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Truck size={28} className="text-primary" />
                    Shipping Information
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      placeholder="First Name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                    />
                    <Input
                      placeholder="Last Name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                    />
                    <Input
                      type="email"
                      placeholder="Email Address"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="sm:col-span-2"
                    />
                    <Input
                      placeholder="Phone Number"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="sm:col-span-2"
                    />
                    <Input
                      placeholder="Street Address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="sm:col-span-2"
                    />
                    <Input
                      placeholder="City"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                    />
                    <Input
                      placeholder="Zip Code"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              )}

              {step === "payment" && (
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <CreditCard size={28} className="text-primary" />
                    Payment Information
                  </h2>

                  <div className="space-y-4">
                    <Input
                      placeholder="Card Number (16 digits)"
                      name="cardNumber"
                      maxLength={16}
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        placeholder="MM/YY"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleInputChange}
                      />
                      <Input
                        placeholder="CVC"
                        maxLength={3}
                        name="cardCvc"
                        value={formData.cardCvc}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === "confirmation" && (
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <Check size={32} className="text-green-600" />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-foreground mb-2">
                    Order Confirmed!
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Your order has been successfully placed. You will receive a
                    confirmation email shortly.
                  </p>
                  <div className="bg-muted p-4 rounded-lg mb-8">
                    <p className="text-sm text-muted-foreground">
                      Order #12345
                    </p>
                    <p className="text-2xl font-bold text-primary mt-2">
                      ${cart.total.toFixed(2)}
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              {step !== "confirmation" && (
                <div className="flex gap-4 mt-8">
                  {step === "payment" && (
                    <Button
                      variant="outline"
                      onClick={() => setStep("shipping")}
                      className="flex-1"
                    >
                      Back
                    </Button>
                  )}
                  <Button
                    onClick={handleNextStep}
                    disabled={
                      step === "shipping"
                        ? !isShippingValid
                        : !isPaymentValid || isProcessing
                    }
                    className="flex-1 bg-primary hover:bg-accent text-white"
                  >
                    {isProcessing
                      ? "Processing..."
                      : step === "shipping"
                        ? "Next"
                        : "Place Order"}
                  </Button>
                </div>
              )}

              {step === "confirmation" && (
                <Link href="/">
                  <Button className="w-full bg-primary hover:bg-accent text-white">
                    Continue Shopping
                  </Button>
                </Link>
              )}
            </motion.div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-lg p-6 shadow-sm sticky top-24"
            >
              <h2 className="text-xl font-bold text-foreground mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-sm text-muted-foreground"
                  >
                    <span>
                      {item.menuItem.name} x {item.quantity}
                    </span>
                    <span>
                      ${(item.menuItem.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-3">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${cart.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax</span>
                  <span>${cart.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery</span>
                  <span>${cart.deliveryFee.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">${cart.total.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
