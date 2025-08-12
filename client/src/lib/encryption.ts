import CryptoJS from 'crypto-js';

const SECRET_KEY = 'restaurant-pos-secret-key-2024';

export function encryptMemberUrl(memberId: string): string {
  const data = {
    memberId,
    timestamp: Date.now(),
    random: Math.random().toString(36).substr(2, 9)
  };
  
  const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
  return encrypted.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

export function decryptMemberUrl(encryptedUrl: string): { memberId: string; timestamp: number } | null {
  try {
    // Restore base64 format
    const restored = encryptedUrl.replace(/-/g, '+').replace(/_/g, '/');
    const paddingNeeded = 4 - (restored.length % 4);
    const padded = restored + '='.repeat(paddingNeeded % 4);
    
    const decrypted = CryptoJS.AES.decrypt(padded, SECRET_KEY);
    const decryptedString = decrypted.toString(CryptoJS.enc.Utf8);
    
    const data = JSON.parse(decryptedString);
    return {
      memberId: data.memberId,
      timestamp: data.timestamp
    };
  } catch (error) {
    return null;
  }
}

export function generateCardNumber(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export function validatePIN(pin: string): boolean {
  return /^\d{4}$/.test(pin);
}
