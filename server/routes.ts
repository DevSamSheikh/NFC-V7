import type { Express } from "express";
import { createServer, type Server } from "http";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { storage } from "./storage";
import { 
  loginSchema, 
  memberCardScanSchema, 
  pinValidationSchema, 
  createOrderSchema,
  insertMemberSchema,
  insertMenuItemSchema
} from "@shared/schema";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// Middleware to verify JWT token
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Admin Authentication
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = loginSchema.parse(req.body);

      const admin = await storage.getAdminByUsername(username);
      if (!admin) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, admin.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign(
        { id: admin.id, username: admin.username, role: admin.role },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        token,
        admin: {
          id: admin.id,
          username: admin.username,
          name: admin.name,
          role: admin.role
        }
      });
    } catch (error) {
      res.status(400).json({ message: "Invalid request data" });
    }
  });

  // Menu Categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Menu Items
  app.get("/api/menu-items", async (req, res) => {
    try {
      const { categoryId } = req.query;
      let items;

      if (categoryId) {
        items = await storage.getMenuItemsByCategory(categoryId as string);
      } else {
        items = await storage.getAllMenuItems();
      }

      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch menu items" });
    }
  });

  app.post("/api/menu-items", authenticateToken, async (req, res) => {
    try {
      const itemData = insertMenuItemSchema.parse(req.body);
      const item = await storage.createMenuItem(itemData);
      res.status(201).json(item);
    } catch (error) {
      res.status(400).json({ message: "Invalid menu item data" });
    }
  });

  // Member Card Scanning
  app.post("/api/scan-card", async (req, res) => {
    try {
      const { cardNumber, encryptedUrl } = memberCardScanSchema.parse(req.body);

      let member;
      if (cardNumber) {
        member = await storage.getMemberByCardNumber(cardNumber);
      } else if (encryptedUrl) {
        member = await storage.getMemberByEncryptedUrl(encryptedUrl);
      }

      if (!member || !member.isActive) {
        return res.status(404).json({ message: "Member not found or inactive" });
      }

      // Return member data without sensitive information
      const { pin, ...memberData } = member;
      res.json(memberData);
    } catch (error) {
      res.status(400).json({ message: "Invalid scan data" });
    }
  });

  // PIN Validation
  app.post("/api/validate-pin", async (req, res) => {
    try {
      const { memberId, pin } = pinValidationSchema.parse(req.body);

      const member = await storage.getMember(memberId);
      if (!member) {
        return res.status(404).json({ message: "Member not found" });
      }

      const isValidPin = await bcrypt.compare(pin, member.pin);
      if (!isValidPin) {
        return res.status(401).json({ message: "Invalid PIN" });
      }

      res.json({ valid: true });
    } catch (error) {
      res.status(400).json({ message: "Invalid PIN validation data" });
    }
  });

  // Create Order and Process Payment
  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = createOrderSchema.parse(req.body);

      let member;
      if (orderData.memberId) {
        member = await storage.getMember(orderData.memberId);
        if (!member) {
          return res.status(404).json({ message: "Member not found" });
        }

        // Validate PIN if member payment involves card (card or split payment)
        if (orderData.paymentMethod === "card" || orderData.paymentMethod === "split") {
          if (!orderData.pin || orderData.pin.length !== 4) {
            return res.status(400).json({ message: "PIN is required for card payments" });
          }
          
          const isValidPin = await bcrypt.compare(orderData.pin, member.pin);
          if (!isValidPin) {
            return res.status(401).json({ message: "Invalid PIN" });
          }
        }
      }

      // Calculate order totals
      let subtotal = 0;
      const itemDetails = [];

      for (const item of orderData.items) {
        const menuItem = await storage.getMenuItem(item.menuItemId);
        if (!menuItem) {
          return res.status(404).json({ message: `Menu item ${item.menuItemId} not found` });
        }

        const itemTotal = parseFloat(menuItem.price) * item.quantity;
        subtotal += itemTotal;

        itemDetails.push({
          id: menuItem.id,
          name: menuItem.name,
          price: parseFloat(menuItem.price),
          quantity: item.quantity,
          total: itemTotal,
          notes: item.notes
        });
      }

      // Get tax rate from settings
      const taxSetting = await storage.getSetting("tax_rate");
      const taxRate = taxSetting ? parseFloat(taxSetting.value) / 100 : 0.08;
      const tax = subtotal * taxRate;

      // Calculate cashback
      let cashbackRate = 0;
      let cashbackEarned = 0;

      if (member) {
        const cashbackSetting = await storage.getSetting(`${member.plan}_cashback_rate`);
        cashbackRate = cashbackSetting ? parseFloat(cashbackSetting.value) / 100 : 0;
        cashbackEarned = subtotal * cashbackRate;
      }

      const total = subtotal + tax;

      // Process payment
      let cardAmount = orderData.cardAmount || 0;
      let cashAmount = orderData.cashAmount || 0;

      if (orderData.paymentMethod === "card") {
        cardAmount = total;
        cashAmount = 0;
      } else if (orderData.paymentMethod === "cash") {
        cardAmount = 0;
        cashAmount = total;
      }

      // Validate sufficient balance for card payment
      if (member && cardAmount > 0) {
        const currentBalance = parseFloat(member.balance);
        if (currentBalance < cardAmount) {
          return res.status(400).json({ message: "Insufficient card balance" });
        }
      }

      // Create invoice
      const invoice = await storage.createInvoice({
        memberId: member?.id,
        items: JSON.stringify(itemDetails),
        subtotal: subtotal.toString(),
        tax: tax.toString(),
        discount: "0.00",
        cashbackEarned: cashbackEarned.toString(),
        cashbackUsed: "0.00",
        total: total.toString(),
        paymentMethod: orderData.paymentMethod,
        cardAmount: cardAmount.toString(),
        cashAmount: cashAmount.toString(),
      });

      // Update member balance and cashback if applicable
      if (member && cardAmount > 0) {
        const newBalance = parseFloat(member.balance) - cardAmount;
        const newCashback = parseFloat(member.cashback) + cashbackEarned;

        await storage.updateMember(member.id, {
          balance: newBalance.toString(),
          cashback: newCashback.toString(),
        });

        // Create transactions
        await storage.createTransaction({
          memberId: member.id,
          type: "purchase",
          amount: (-cardAmount).toString(),
          description: `Purchase - Invoice #${invoice.id}`,
          invoiceId: invoice.id,
        });

        if (cashbackEarned > 0) {
          await storage.createTransaction({
            memberId: member.id,
            type: "cashback_earned",
            amount: cashbackEarned.toString(),
            description: `Cashback earned - ${cashbackRate * 100}%`,
            invoiceId: invoice.id,
          });
        }
      }

      res.status(201).json({ 
        invoice,
        message: "Order processed successfully" 
      });
    } catch (error) {
      console.error("Order processing error:", error);
      res.status(400).json({ message: "Failed to process order" });
    }
  });

  // Member Management
  app.get("/api/members", authenticateToken, async (req, res) => {
    try {
      const members = await storage.getAllMembers();
      res.json(members);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch members" });
    }
  });

  app.post("/api/members", authenticateToken, async (req, res) => {
    try {
      const memberData = insertMemberSchema.parse(req.body);

      // Hash PIN
      const hashedPin = await bcrypt.hash(memberData.pin, 10);

      const member = await storage.createMember({
        ...memberData,
        pin: hashedPin,
      });

      const { pin, ...safeData } = member;
      res.status(201).json(safeData);
    } catch (error) {
      res.status(400).json({ message: "Failed to create member" });
    }
  });

  // Member Profile (accessible via encrypted URL)
  app.get("/api/member-profile/:encryptedUrl", async (req, res) => {
    try {
      const { encryptedUrl } = req.params;

      const member = await storage.getMemberByEncryptedUrl(encryptedUrl);
      if (!member) {
        return res.status(404).json({ message: "Member not found" });
      }

      // Get recent transactions
      const transactions = await storage.getMemberTransactions(member.id);
      const recentTransactions = transactions.slice(0, 10);

      const { pin, ...memberData } = member;
      res.json({
        member: memberData,
        transactions: recentTransactions,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch member profile" });
    }
  });

  // Settings
  app.get("/api/settings", authenticateToken, async (req, res) => {
    try {
      const settings = await storage.getAllSettings();
      res.json(settings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  // Get all transactions (for analytics/sales history)
  app.get("/api/transactions", async (req, res) => {
    try {
      const transactions = await storage.getAllInvoices();
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  // Get menu items (optionally filtered by category)
  app.get("/api/menu-items", (req, res) => {
    const categoryId = req.query.category as string;
    const menuItems = storage.getMenuItems(categoryId);
    res.json(menuItems);
  });

  // Get all menu items
  app.get("/api/menu-items/all", (req, res) => {
    const menuItems = storage.getMenuItems();
    res.json(menuItems);
  });

  const httpServer = createServer(app);
  return httpServer;
}