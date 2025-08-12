
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, QrCode, X, CheckCircle2, Loader2 } from "lucide-react";
import type { Member } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface NFCScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMemberScanned: (member: Member) => void;
}

export default function NFCScannerModal({ isOpen, onClose, onMemberScanned }: NFCScannerModalProps) {
  const [scanMode, setScanMode] = useState<"nfc" | "qr" | "manual">("nfc");
  const [cardNumber, setCardNumber] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const { toast } = useToast();

  const memberLookupMutation = useMutation({
    mutationFn: async (cardNumber: string) => {
      const response = await apiRequest("GET", `/api/members/card/${cardNumber}`);
      return response.json();
    },
    onSuccess: (member: Member) => {
      setIsScanning(false);
      onMemberScanned(member);
      setCardNumber("");
      toast({ title: "Member found!", description: `Welcome ${member.name}` });
    },
    onError: () => {
      setIsScanning(false);
      toast({
        title: "Member not found",
        description: "Please check the card number and try again.",
        variant: "destructive"
      });
    }
  });

  const handleManualScan = () => {
    if (cardNumber.length < 6) {
      toast({ title: "Invalid card number", description: "Card number must be at least 6 digits", variant: "destructive" });
      return;
    }
    setIsScanning(true);
    memberLookupMutation.mutate(cardNumber);
  };

  const simulateNFCScan = () => {
    setIsScanning(true);
    // Simulate scanning delay
    setTimeout(() => {
      memberLookupMutation.mutate("NFC123456789");
    }, 2000);
  };

  const testModeScan = () => {
    setIsScanning(true);
    // Test with a known member card number
    setTimeout(() => {
      memberLookupMutation.mutate("TEST123456");
    }, 1000);
  };

  const handleClose = () => {
    setCardNumber("");
    setScanMode("nfc");
    setIsScanning(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-auto animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Scan Member Card</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Scan Method Selection */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            <button
              onClick={() => setScanMode("nfc")}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                scanMode === "nfc"
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="w-8 h-8 mx-auto mb-2 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-sm font-medium">NFC</div>
              <div className="text-xs text-gray-500">Tap to scan</div>
            </button>

            <button
              onClick={() => setScanMode("qr")}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                scanMode === "qr"
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="w-8 h-8 mx-auto mb-2 bg-blue-100 rounded-lg flex items-center justify-center">
                <QrCode className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-sm font-medium">QR Code</div>
              <div className="text-xs text-gray-500">Scan QR code</div>
            </button>

            <button
              onClick={() => setScanMode("manual")}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                scanMode === "manual"
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="w-8 h-8 mx-auto mb-2 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-sm font-medium">Manual</div>
              <div className="text-xs text-gray-500">Enter manually</div>
            </button>
          </div>

          {/* Scan Content */}
          {scanMode === "nfc" && (
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center relative">
                {isScanning ? (
                  <div className="absolute inset-0 bg-blue-500/20 rounded-2xl animate-ping"></div>
                ) : null}
                <CreditCard className="w-12 h-12 text-blue-600 relative z-10" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">Hold card near device</h3>
              <p className="text-gray-600 mb-6">Position the member card within 2cm of the NFC reader</p>
              
              <div className="flex items-center justify-center mb-6">
                {isScanning ? (
                  <div className="flex items-center space-x-2 text-blue-600">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm font-medium">Scanning...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-sm font-medium">Ready to scan</span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <Button
                  onClick={simulateNFCScan}
                  disabled={isScanning}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  {isScanning ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Scanning...
                    </>
                  ) : (
                    "Simulate NFC Scan"
                  )}
                </Button>
                
                <Button
                  onClick={testModeScan}
                  disabled={isScanning}
                  variant="outline"
                  className="w-full border-green-500 text-green-600 hover:bg-green-50"
                >
                  🧪 Test Mode Scan
                </Button>
              </div>
            </div>
          )}

          {scanMode === "qr" && (
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
                <QrCode className="w-12 h-12 text-blue-600" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">Scan QR Code</h3>
              <p className="text-gray-600 mb-6">Point the camera at the QR code on the member card</p>
              
              <Button
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                disabled
              >
                Camera Scanner (Coming Soon)
              </Button>
            </div>
          )}

          {scanMode === "manual" && (
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Enter Card Number</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Card Number
                  </label>
                  <Input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter card number"
                    className="w-full text-center text-lg font-mono tracking-wider"
                    maxLength={16}
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter the card number found on the member card</p>
                </div>

                <Button
                  onClick={handleManualScan}
                  disabled={cardNumber.length < 6 || isScanning}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  {isScanning ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Looking up member...
                    </>
                  ) : (
                    "Find Member"
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
