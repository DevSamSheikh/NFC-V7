
import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  ShoppingCart, 
  Trash2, 
  Minus, 
  Plus, 
  CreditCard, 
  DollarSign, 
  User, 
  ArrowRight, 
  ArrowLeft,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Receipt,
  Users,
  Clock,
  Banknote,
  Eye,
  EyeOff,
  Printer,
  Pause,
  RotateCcw,
  Split,
  Wallet
} from "lucide-react";
import type { MenuItem, Member, OrderItem, Transaction } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { generateInvoicePDF } from "@/lib/pdf-generator";

interface InvoicePanelProps {
  cartItems: OrderItem[];
  scannedMember: Member | null;
  isPinValidated: boolean;
  onScanCard: () => void;
  onPinValidated: () => void;
  onOrderComplete: () => void;
  onUpdateCartItem: (itemId: string, quantity: number) => void;
  onRemoveCartItem: (itemId: string) => void;
  onLoadHeldOrder: (heldOrder: any) => void;
}

type CustomerType = 'walkIn' | 'member';
type PaymentMethod = 'cash' | 'card' | 'split' | 'balance';
type Step = 'customer' | 'cart' | 'payment' | 'bill';

export default function InvoicePanel({
  cartItems,
  scannedMember,
  isPinValidated,
  onScanCard,
  onPinValidated,
  onOrderComplete,
  onUpdateCartItem,
  onRemoveCartItem,
  onLoadHeldOrder,
}: InvoicePanelProps) {
  const [currentStep, setCurrentStep] = useState<Step>('customer');
  const [customerType, setCustomerType] = useState<CustomerType>('walkIn');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cashAmount, setCashAmount] = useState("");
  const [cardAmount, setCardAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [completedTransaction, setCompletedTransaction] = useState<any>(null);
  const { toast } = useToast();

  const { data: menuItems = [] } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu-items"],
  });

  const { data: heldOrders = [] } = useQuery({
    queryKey: ["/api/held-orders"],
    queryFn: () => Promise.resolve([]),
  });

  const createTransactionMutation = useMutation({
    mutationFn: async (transactionData: any) => {
      const response = await apiRequest("POST", "/api/transactions", transactionData);
      return response.json();
    },
    onSuccess: (transaction: Transaction) => {
      setIsProcessing(false);
      setCompletedTransaction(transaction);
      setCurrentStep('bill');
      
      toast({
        title: "Order completed successfully!",
        description: `Transaction ID: ${transaction.id.substring(0, 8)}`,
      });
    },
    onError: (error: any) => {
      setIsProcessing(false);
      toast({
        title: "Transaction failed",
        description: error.message || "Please try again",
        variant: "destructive"
      });
    }
  });

  const validatePinMutation = useMutation({
    mutationFn: async (pinData: { memberId: string; pin: string }) => {
      const response = await apiRequest("POST", "/api/members/validate-pin", pinData);
      return response.json();
    },
    onSuccess: () => {
      onPinValidated();
      setPin("");
      toast({ title: "PIN verified successfully!" });
    },
    onError: () => {
      toast({
        title: "Invalid PIN",
        description: "Please check your PIN and try again",
        variant: "destructive"
      });
    }
  });

  // Calculate totals
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const menuItem = menuItems.find(mi => mi.id === item.menuItemId);
      return total + (item.quantity * parseFloat(menuItem?.price || "0"));
    }, 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.1;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const calculateChange = () => {
    if (paymentMethod === 'cash') {
      const received = parseFloat(cashAmount) || 0;
      return Math.max(0, received - calculateTotal());
    } else if (paymentMethod === 'split') {
      const cash = parseFloat(cashAmount) || 0;
      const card = parseFloat(cardAmount) || 0;
      return Math.max(0, (cash + card) - calculateTotal());
    }
    return 0;
  };

  const handlePinSubmit = () => {
    if (!scannedMember || pin.length !== 4) return;
    
    validatePinMutation.mutate({
      memberId: scannedMember.id,
      pin: pin
    });
  };

  const handleCompleteOrder = () => {
    if (cartItems.length === 0) return;

    setIsProcessing(true);

    const transactionData = {
      items: cartItems,
      customerId: scannedMember?.id || null,
      paymentMethod,
      total: calculateTotal(),
      subtotal: calculateSubtotal(),
      tax: calculateTax(),
      cashAmount: paymentMethod === 'cash' ? parseFloat(cashAmount) || 0 : paymentMethod === 'split' ? parseFloat(cashAmount) || 0 : null,
      cardAmount: paymentMethod === 'card' ? calculateTotal() : paymentMethod === 'split' ? parseFloat(cardAmount) || 0 : null,
      notes: notes || null
    };

    createTransactionMutation.mutate(transactionData);
  };

  const handlePrintAndComplete = () => {
    if (completedTransaction) {
      try {
        generateInvoicePDF(
          {
            id: completedTransaction.id,
            createdAt: new Date().toISOString(),
            subtotal: calculateSubtotal().toFixed(2),
            tax: calculateTax().toFixed(2),
            total: calculateTotal().toFixed(2),
            paymentMethod: paymentMethod,
            cashbackEarned: (scannedMember && customerType === 'member' ? calculateTotal() * 0.02 : 0).toFixed(2),
            cardAmount: paymentMethod === 'card' ? calculateTotal().toFixed(2) : cardAmount || "0.00",
            cashAmount: paymentMethod === 'cash' ? cashAmount : paymentMethod === 'split' ? cashAmount : "0.00"
          },
          scannedMember,
          cartItems.map(item => {
            const menuItem = menuItems.find(mi => mi.id === item.menuItemId);
            return {
              menuItem: {
                name: menuItem?.name || "Unknown Item"
              },
              quantity: item.quantity,
              total: item.quantity * parseFloat(menuItem?.price || "0")
            };
          })
        );
      } catch (error) {
        console.error('PDF generation failed:', error);
        toast({
          title: "Print failed",
          description: "Could not generate receipt",
          variant: "destructive"
        });
      }
    }
    handleReset();
  };

  const handleReset = () => {
    setCurrentStep('customer');
    setCustomerType('walkIn');
    setPaymentMethod('cash');
    setPin("");
    setCashAmount("");
    setCardAmount("");
    setNotes("");
    setCompletedTransaction(null);
    onOrderComplete();
  };

  const canProceedToCart = () => {
    if (customerType === 'member') {
      return scannedMember && isPinValidated;
    }
    return true;
  };

  const canProceedToPayment = () => {
    return cartItems.length > 0;
  };

  const canCompleteOrder = () => {
    if (cartItems.length === 0) return false;
    
    if (paymentMethod === 'cash') {
      const received = parseFloat(cashAmount) || 0;
      return received >= calculateTotal();
    } else if (paymentMethod === 'split') {
      const cash = parseFloat(cashAmount) || 0;
      const card = parseFloat(cardAmount) || 0;
      return (cash + card) >= calculateTotal();
    } else if (paymentMethod === 'balance' && scannedMember) {
      return parseFloat(scannedMember.balance) >= calculateTotal();
    }
    
    return true;
  };

  const getStepNumber = () => {
    switch (currentStep) {
      case 'customer': return 1;
      case 'cart': return 2;
      case 'payment': return 3;
      case 'bill': return 4;
      default: return 1;
    }
  };

  return (
    <div className="h-full bg-white border-l shadow-xl flex flex-col max-h-screen">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-3">
            <ShoppingCart className="w-6 h-6" />
            <div>
              <h2 className="text-lg font-bold">Multi-Step Checkout</h2>
              <p className="text-sm text-blue-100">Step {getStepNumber()} of 4</p>
            </div>
          </div>
          <Badge className="bg-white/20 text-white border-white/30">
            {cartItems.length} items
          </Badge>
        </div>

        {/* Step Progress Indicator */}
        <div className="flex items-center space-x-2">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                step <= getStepNumber() 
                  ? 'bg-white text-blue-600' 
                  : 'bg-white/20 text-white/60'
              }`}>
                {step}
              </div>
              {step < 4 && (
                <div className={`w-8 h-0.5 ${
                  step < getStepNumber() ? 'bg-white' : 'bg-white/20'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Step 1: Customer Type Selection */}
        {currentStep === 'customer' && (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 p-4 space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Select Customer Type</h3>
                <p className="text-gray-600">Choose how this customer will be processed</p>
              </div>

              <div className="space-y-4">
                {/* Walk-in Customer */}
                <Card 
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    customerType === 'walkIn' 
                      ? 'ring-2 ring-green-500 bg-green-50' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setCustomerType('walkIn')}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        customerType === 'walkIn' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        <Users className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900">Walk-in Customer</h4>
                        <p className="text-sm text-gray-600">Regular customer without membership</p>
                        <div className="flex space-x-2 mt-2">
                          <Badge variant="secondary" className="text-xs">Quick Checkout</Badge>
                          <Badge variant="secondary" className="text-xs">Cash/Card</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Member Customer */}
                <Card 
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    customerType === 'member' 
                      ? 'ring-2 ring-blue-500 bg-blue-50' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setCustomerType('member')}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        customerType === 'member' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        <User className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900">Member Customer</h4>
                        <p className="text-sm text-gray-600">Customer with membership card</p>
                        <div className="flex space-x-2 mt-2">
                          <Badge variant="secondary" className="text-xs">Cashback</Badge>
                          <Badge variant="secondary" className="text-xs">Balance Payment</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Member Card Section */}
              {customerType === 'member' && (
                <div className="mt-6 space-y-4">
                  {!scannedMember ? (
                    <Card className="border-dashed border-2 border-blue-200">
                      <CardContent className="p-6 text-center">
                        <CreditCard className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                        <h4 className="font-bold text-gray-900 mb-2">Link Member Card</h4>
                        <p className="text-sm text-gray-600 mb-4">
                          Use NFC, QR code, or enter manually
                        </p>
                        <Button 
                          onClick={onScanCard}
                          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                        >
                          <CreditCard className="w-4 h-4 mr-2" />
                          Scan Card
                        </Button>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="bg-green-50 border-green-200">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-bold text-green-900">{scannedMember.name}</h4>
                            <p className="text-sm text-green-700">Card: {scannedMember.cardNumber}</p>
                            <p className="text-sm text-green-700">Balance: ${scannedMember.balance}</p>
                          </div>
                        </div>

                        {!isPinValidated && (
                          <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Verify PIN to continue
                            </label>
                            <div className="flex space-x-2">
                              <div className="relative flex-1">
                                <Input
                                  type={showPin ? "text" : "password"}
                                  value={pin}
                                  onChange={(e) => setPin(e.target.value.replace(/\D/g, '').substring(0, 4))}
                                  placeholder="Enter 4-digit PIN"
                                  className="text-center text-lg font-mono tracking-wider pr-10"
                                  maxLength={4}
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowPin(!showPin)}
                                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                              </div>
                              <Button
                                onClick={handlePinSubmit}
                                disabled={pin.length !== 4 || validatePinMutation.isPending}
                                size="sm"
                              >
                                {validatePinMutation.isPending ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  "Verify"
                                )}
                              </Button>
                            </div>
                          </div>
                        )}

                        {isPinValidated && (
                          <div className="mt-4 p-3 bg-green-100 rounded-lg">
                            <div className="flex items-center text-green-800">
                              <CheckCircle2 className="w-4 h-4 mr-2" />
                              <span className="text-sm font-medium">PIN Verified ✓</span>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}

              {/* Held Orders */}
              {heldOrders.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-bold text-gray-900 mb-3 flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    Held Orders
                  </h4>
                  <div className="space-y-2">
                    {heldOrders.map((order: any) => (
                      <Card key={order.id} className="cursor-pointer hover:bg-gray-50">
                        <CardContent className="p-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900">Order #{order.id.substring(0, 8)}</p>
                              <p className="text-sm text-gray-600">{order.items.length} items • ${order.total}</p>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => onLoadHeldOrder(order)}
                            >
                              Load
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex-shrink-0 p-4 border-t bg-white">
              <Button
                onClick={() => setCurrentStep('cart')}
                disabled={!canProceedToCart()}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                Continue to Cart
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Add Items to Cart */}
        {currentStep === 'cart' && (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 p-4 space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Add Items to Cart</h3>
                <p className="text-gray-600">Review and modify your order</p>
              </div>

              {/* Order Amount Display */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-sm text-blue-600 mb-1">Current Order Amount</p>
                    <p className="text-2xl font-bold text-blue-800">${calculateTotal().toFixed(2)}</p>
                    {scannedMember && customerType === 'member' && (
                      <p className="text-sm text-green-600 mt-2">
                        Available Balance: ${scannedMember.balance}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {cartItems.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <h4 className="text-base font-semibold text-gray-900 mb-1">Cart is empty</h4>
                  <p className="text-sm text-gray-600">Add items from the menu to continue</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {cartItems.map((item) => {
                    const menuItem = menuItems.find(mi => mi.id === item.menuItemId);
                    if (!menuItem) return null;

                    const itemTotal = item.quantity * parseFloat(menuItem.price);

                    return (
                      <Card key={item.menuItemId} className="hover:shadow-sm transition-shadow border border-gray-100">
                        <CardContent className="p-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <i className="fas fa-utensils text-blue-600 text-sm"></i>
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-gray-900 line-clamp-1 text-sm">{menuItem.name}</h4>
                              <p className="text-xs text-gray-600">${parseFloat(menuItem.price).toFixed(2)} each</p>
                              <p className="text-sm font-bold text-blue-600">${itemTotal.toFixed(2)}</p>
                            </div>

                            <div className="flex items-center space-x-1 flex-shrink-0">
                              <button
                                onClick={() => onUpdateCartItem(item.menuItemId, item.quantity - 1)}
                                className="w-7 h-7 rounded-md bg-red-100 hover:bg-red-200 flex items-center justify-center text-red-600 font-bold transition-all duration-200"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              
                              <span className="font-bold text-base min-w-[1.5rem] text-center">{item.quantity}</span>
                              
                              <button
                                onClick={() => onUpdateCartItem(item.menuItemId, item.quantity + 1)}
                                className="w-7 h-7 rounded-md bg-blue-500 hover:bg-blue-600 flex items-center justify-center text-white font-bold transition-all duration-200"
                              >
                                <Plus className="w-3 h-3" />
                              </button>

                              <button
                                onClick={() => onRemoveCartItem(item.menuItemId)}
                                className="w-7 h-7 rounded-md bg-gray-100 hover:bg-red-100 flex items-center justify-center text-gray-600 hover:text-red-600 transition-all duration-200"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}

              {/* Order Notes */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Order Notes (Optional)
                </label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any special instructions..."
                  rows={3}
                  className="resize-none"
                />
              </div>
            </div>

            <div className="flex-shrink-0 p-4 border-t bg-white space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Button
                  onClick={() => setCurrentStep('customer')}
                  variant="outline"
                  size="sm"
                  className="flex-shrink-0"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button
                  disabled={cartItems.length === 0}
                  className="flex-shrink-0 px-4 py-2 hover:bg-orange-50"
                >
                  <Pause className="w-4 h-4 mr-1" />
                  Hold
                </Button>
                <Button
                  onClick={() => setCurrentStep('payment')}
                  disabled={!canProceedToPayment()}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  Payment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Order Summary & Payment */}
        {currentStep === 'payment' && (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 p-4 space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Order Summary & Payment</h3>
                <p className="text-gray-600">Review order and choose payment method</p>
              </div>

              {/* Order Summary */}
              <Card className="bg-gray-50 border-gray-200">
                <CardContent className="p-4">
                  <h4 className="font-bold text-gray-900 mb-3">Order Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Subtotal ({cartItems.length} items):</span>
                      <span>${calculateSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax (10%):</span>
                      <span>${calculateTax().toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span className="text-blue-600">${calculateTotal().toFixed(2)}</span>
                    </div>
                    {customerType === 'member' && scannedMember && (
                      <div className="mt-3 pt-3 border-t">
                        <div className="flex justify-between text-sm">
                          <span>Cashback (2%):</span>
                          <span className="text-green-600">+${(calculateTotal() * 0.02).toFixed(2)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Payment Methods */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-900">Choose Payment Method</h4>

                {/* Cash Payment */}
                <Card 
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    paymentMethod === 'cash' 
                      ? 'ring-2 ring-green-500 bg-green-50' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setPaymentMethod('cash')}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        paymentMethod === 'cash' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        <Banknote className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900">Cash Payment</h4>
                        <p className="text-sm text-gray-600">Pay with cash</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Card Payment */}
                <Card 
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    paymentMethod === 'card' 
                      ? 'ring-2 ring-blue-500 bg-blue-50' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        paymentMethod === 'card' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900">Card Payment</h4>
                        <p className="text-sm text-gray-600">Credit/Debit card</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Split Payment */}
                <Card 
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    paymentMethod === 'split' 
                      ? 'ring-2 ring-purple-500 bg-purple-50' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setPaymentMethod('split')}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        paymentMethod === 'split' ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        <Split className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900">Split Payment</h4>
                        <p className="text-sm text-gray-600">Cash + Card</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Member Balance Payment */}
                {customerType === 'member' && scannedMember && (
                  <Card 
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      paymentMethod === 'balance' 
                        ? 'ring-2 ring-orange-500 bg-orange-50' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setPaymentMethod('balance')}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          paymentMethod === 'balance' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'
                        }`}>
                          <Wallet className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900">Member Balance</h4>
                          <p className="text-sm text-gray-600">
                            Available: ${scannedMember.balance}
                          </p>
                          {parseFloat(scannedMember.balance) < calculateTotal() && (
                            <p className="text-sm text-red-600 font-medium">
                              Insufficient balance
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Payment Details */}
              {paymentMethod === 'cash' && (
                <Card className="border-green-200 bg-green-50">
                  <CardContent className="p-4">
                    <h4 className="font-bold text-gray-900 mb-3">Cash Payment Details</h4>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Amount Received
                        </label>
                        <Input
                          type="number"
                          value={cashAmount}
                          onChange={(e) => setCashAmount(e.target.value)}
                          placeholder="0.00"
                          className="text-lg font-mono text-center"
                          step="0.01"
                          min="0"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-white rounded-lg border">
                          <p className="text-sm text-gray-600">Total Due</p>
                          <p className="text-lg font-bold text-gray-900">
                            ${calculateTotal().toFixed(2)}
                          </p>
                        </div>
                        <div className="p-3 bg-white rounded-lg border">
                          <p className="text-sm text-gray-600">Change</p>
                          <p className={`text-lg font-bold ${
                            calculateChange() >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            ${calculateChange().toFixed(2)}
                          </p>
                        </div>
                      </div>

                      {parseFloat(cashAmount) > 0 && parseFloat(cashAmount) < calculateTotal() && (
                        <div className="flex items-center text-red-600 bg-red-50 p-3 rounded-lg">
                          <AlertCircle className="w-5 h-5 mr-2" />
                          <span className="text-sm font-medium">
                            Insufficient payment
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {paymentMethod === 'split' && (
                <Card className="border-purple-200 bg-purple-50">
                  <CardContent className="p-4">
                    <h4 className="font-bold text-gray-900 mb-3">Split Payment Details</h4>
                    
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Cash Amount
                          </label>
                          <Input
                            type="number"
                            value={cashAmount}
                            onChange={(e) => setCashAmount(e.target.value)}
                            placeholder="0.00"
                            className="text-center"
                            step="0.01"
                            min="0"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Card Amount
                          </label>
                          <Input
                            type="number"
                            value={cardAmount}
                            onChange={(e) => setCardAmount(e.target.value)}
                            placeholder="0.00"
                            className="text-center"
                            step="0.01"
                            min="0"
                          />
                        </div>
                      </div>

                      <div className="p-3 bg-white rounded-lg border text-center">
                        <p className="text-sm text-gray-600">Total Payment</p>
                        <p className="text-lg font-bold text-gray-900">
                          ${((parseFloat(cashAmount) || 0) + (parseFloat(cardAmount) || 0)).toFixed(2)} / ${calculateTotal().toFixed(2)}
                        </p>
                      </div>

                      {((parseFloat(cashAmount) || 0) + (parseFloat(cardAmount) || 0)) < calculateTotal() && (
                        <div className="flex items-center text-red-600 bg-red-50 p-3 rounded-lg">
                          <AlertCircle className="w-5 h-5 mr-2" />
                          <span className="text-sm font-medium">
                            Total payment amount is insufficient
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            <div className="flex-shrink-0 p-4 border-t bg-white space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Button
                  onClick={() => setCurrentStep('cart')}
                  variant="outline"
                  size="sm"
                  className="flex-shrink-0"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={handleCompleteOrder}
                  disabled={!canCompleteOrder() || isProcessing}
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                >
                  {isProcessing ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Receipt className="w-4 h-4 mr-2" />
                  )}
                  Complete Order
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Bill Preview & Completion */}
        {currentStep === 'bill' && (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 p-4 space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Order Complete!</h3>
                <p className="text-gray-600">Transaction processed successfully</p>
              </div>

              {/* Thermal Printer Preview */}
              <Card className="bg-white border-2 border-gray-200">
                <CardContent className="p-6 font-mono text-sm">
                  <div className="text-center border-b pb-4 mb-4">
                    <h4 className="text-lg font-bold">RestoCash POS</h4>
                    <p className="text-xs">Restaurant Receipt</p>
                    <p className="text-xs">{new Date().toLocaleString()}</p>
                  </div>

                  {scannedMember && (
                    <div className="border-b pb-2 mb-2">
                      <p><strong>Customer:</strong> {scannedMember.name}</p>
                      <p><strong>Card:</strong> {scannedMember.cardNumber}</p>
                    </div>
                  )}

                  <div className="space-y-1 border-b pb-2 mb-2">
                    {cartItems.map((item) => {
                      const menuItem = menuItems.find(mi => mi.id === item.menuItemId);
                      if (!menuItem) return null;
                      const itemTotal = item.quantity * parseFloat(menuItem.price);
                      return (
                        <div key={item.menuItemId} className="flex justify-between">
                          <span>{menuItem.name} x{item.quantity}</span>
                          <span>${itemTotal.toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>${calculateSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax:</span>
                      <span>${calculateTax().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold border-t pt-1">
                      <span>TOTAL:</span>
                      <span>${calculateTotal().toFixed(2)}</span>
                    </div>
                    
                    <div className="border-t pt-1 mt-2">
                      <div className="flex justify-between">
                        <span>Payment:</span>
                        <span>{paymentMethod.toUpperCase()}</span>
                      </div>
                      {paymentMethod === 'cash' && (
                        <>
                          <div className="flex justify-between">
                            <span>Cash Received:</span>
                            <span>${cashAmount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Change:</span>
                            <span>${calculateChange().toFixed(2)}</span>
                          </div>
                        </>
                      )}
                    </div>

                    {customerType === 'member' && scannedMember && (
                      <div className="border-t pt-1 mt-2">
                        <div className="flex justify-between text-green-600">
                          <span>Cashback Earned:</span>
                          <span>+${(calculateTotal() * 0.02).toFixed(2)}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="text-center mt-4 pt-4 border-t">
                    <p className="text-xs">Thank you for your business!</p>
                    <p className="text-xs">Transaction ID: {completedTransaction?.id?.substring(0, 8)}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex-shrink-0 p-4 border-t bg-white space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={handlePrintAndComplete}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print & Complete
                </Button>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="relative"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  New Order
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
