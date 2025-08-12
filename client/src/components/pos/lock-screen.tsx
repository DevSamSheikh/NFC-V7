
import { useState } from "react";
import { Button } from "@/components/ui/button";
import 'animate.css';

interface LockScreenProps {
  isLocked: boolean;
  onUnlock: () => void;
}

export default function LockScreen({ isLocked, onUnlock }: LockScreenProps) {
  const [pin, setPin] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const correctPin = "1234"; // In a real app, this would be stored securely

  const handleNumberClick = (number: string) => {
    if (pin.length < 4) {
      setPin(prev => prev + number);
    }
  };

  const handleBackspace = () => {
    setPin(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setPin("");
  };

  const handleSubmit = () => {
    if (pin === correctPin) {
      onUnlock();
      setPin("");
    } else {
      setIsShaking(true);
      setTimeout(() => {
        setIsShaking(false);
        setPin("");
      }, 500);
    }
  };

  const keypadNumbers = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['Clear', '0', '←']
  ];

  if (!isLocked) return null;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-repeat animate-pulse" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M50 50m-30 0a30 30 0 1 1 60 0a30 30 0 1 1 -60 0'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative mt-24 z-10 w-full max-w-lg mx-auto p-8">
        <div className="text-center mb-8">
          {/* Logo with glow effect */}
          <div className="flex items-center ">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm shadow-2xl border border-white/20 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
              <i className="fas fa-cash-register text-white text-4xl relative z-10"></i>
            </div>
            <h1 className="text-5xl font-bold text-white  tracking-wide">RestoCash</h1>
          </div>
          <p className="text-blue-200 text-xl mb-2">Point of Sale System</p>
          <div className="h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent w-64 mx-auto mb-2"></div>
          <p className="text-blue-300 text-lg font-medium">Enter PIN to unlock</p>
        </div>

        {/* PIN Input Display with enhanced styling */}
        <div className={`flex justify-center space-x-6 mb-8 ${isShaking ? 'animate-bounce' : ''}`}>
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className={`w-6 h-6 rounded-full border-3 transition-all duration-300 ${pin.length > index
                ? 'bg-gradient-to-r from-green-400 to-green-500 border-green-400 shadow-lg shadow-green-400/50'
                : 'border-white/50'
                } ${isShaking ? 'bg-red-500 border-red-500 shadow-lg shadow-red-500/50' : ''}`}
            />
          ))}
        </div>

        {/* Enhanced Virtual Keypad */}
        <div className="bg-white/10 w-[80%] m-auto backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl animate__animated animate__backInUp ">
          <div className="grid gap-5">
            {keypadNumbers.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-3 gap-5">
                {row.map((key) => (
                  <Button
                    key={key}
                    variant="ghost"
                    className={`h-12 text-white border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transition-all duration-300 backdrop-blur-sm rounded-xl ${key === 'Clear' || key === '←' ? 'text-lg font-semibold' : 'text-3xl font-bold'
                      } hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl`}
                    onClick={() => {
                      if (key === 'Clear') {
                        handleClear();
                      } else if (key === '←') {
                        handleBackspace();
                      } else {
                        handleNumberClick(key);
                      }
                    }}
                  >
                    {key === '←' ? '⌫' : key}
                  </Button>
                ))}
              </div>
            ))}
          </div>

          <Button
            className="w-full mt-6 h-16 bg-gradient-to-r from-green-500 via-green-600 to-emerald-600 hover:from-green-600 hover:via-green-700 hover:to-emerald-700 text-white font-bold text-xl rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleSubmit}
            disabled={pin.length !== 4}
          >
            <i className="fas fa-unlock-alt mr-3"></i>
            Unlock System
          </Button>
        </div>

        <div className="text-center mt-10 text-blue-200">
          <p className="text-lg font-medium">System Secured</p>
          <p className="text-sm mt-2 opacity-80">Contact administrator if PIN is forgotten</p>
        </div>
      </div>
    </div>
  );
}
