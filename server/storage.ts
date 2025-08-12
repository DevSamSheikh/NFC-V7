import { 
  type Member, type InsertMember,
  type MenuCategory, type InsertMenuCategory,
  type MenuItem, type InsertMenuItem,
  type Transaction, type InsertTransaction,
  type Invoice, type InsertInvoice,
  type Admin, type InsertAdmin,
  type Setting, type InsertSetting
} from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";

export interface IStorage {
  // Members
  getMember(id: string): Promise<Member | undefined>;
  getMemberByCardNumber(cardNumber: string): Promise<Member | undefined>;
  getMemberByEncryptedUrl(encryptedUrl: string): Promise<Member | undefined>;
  createMember(member: InsertMember): Promise<Member>;
  updateMember(id: string, updates: Partial<Member>): Promise<Member | undefined>;
  getAllMembers(): Promise<Member[]>;

  // Menu Categories
  getAllCategories(): Promise<MenuCategory[]>;
  createCategory(category: InsertMenuCategory): Promise<MenuCategory>;

  // Menu Items
  getMenuItemsByCategory(categoryId: string): Promise<MenuItem[]>;
  getAllMenuItems(): Promise<MenuItem[]>;
  getMenuItem(id: string): Promise<MenuItem | undefined>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  updateMenuItem(id: string, updates: Partial<MenuItem>): Promise<MenuItem | undefined>;

  // Transactions
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getMemberTransactions(memberId: string): Promise<Transaction[]>;

  // Invoices
  createInvoice(invoice: InsertInvoice): Promise<Invoice>;
  getInvoice(id: string): Promise<Invoice | undefined>;
  getMemberInvoices(memberId: string): Promise<Invoice[]>;
  getAllInvoices(): Promise<Invoice[]>;

  // Admins
  getAdminByUsername(username: string): Promise<Admin | undefined>;
  createAdmin(admin: InsertAdmin): Promise<Admin>;

  // Settings
  getSetting(key: string): Promise<Setting | undefined>;
  setSetting(setting: InsertSetting): Promise<Setting>;
  getAllSettings(): Promise<Setting[]>;
}

export class MemStorage implements IStorage {
  private members: Map<string, Member> = new Map();
  private categories: Map<string, MenuCategory> = new Map();
  private menuItems: Map<string, MenuItem> = new Map();
  private transactions: Map<string, Transaction> = new Map();
  private invoices: Map<string, Invoice> = new Map();
  private admins: Map<string, Admin> = new Map();
  private settings: Map<string, Setting> = new Map();

  constructor() {
    this.initializeData();
  }

  private async initializeData() {
    // Initialize default admin
    const adminId = randomUUID();
    const hashedPassword = await bcrypt.hash("admin123", 10);
    this.admins.set(adminId, {
      id: adminId,
      username: "admin",
      password: hashedPassword,
      role: "admin",
      name: "System Administrator",
      isActive: true,
    });

    // Initialize menu categories
    const categories = [
      { name: "Breakfast", icon: "fas fa-egg" },
      { name: "Lunch", icon: "fas fa-hamburger" },
      { name: "Dinner", icon: "fas fa-pizza-slice" },
      { name: "Soup", icon: "fas fa-bowl-food" },
      { name: "Desserts", icon: "fas fa-ice-cream" },
      { name: "Side Dish", icon: "fas fa-leaf" },
      { name: "Appetizer", icon: "fas fa-cheese" },
      { name: "Beverages", icon: "fas fa-mug-hot" }
    ];

    const categoryIds: string[] = [];
    categories.forEach(cat => {
      const id = randomUUID();
      categoryIds.push(id);
      this.categories.set(id, {
        id,
        name: cat.name,
        icon: cat.icon,
        isActive: true,
      });
    });

    // Initialize sample menu items for all categories
    const allCategories = Array.from(this.categories.values());

    // Lunch items
    const lunchCategoryId = allCategories.find(c => c.name === "Lunch")?.id;
    if (lunchCategoryId) {
      const lunchItems = [
        {
          name: "Pasta Bolognese",
          description: "Delicious beef lasagna with double chili Delicious Beef",
          price: "50.5",
          imageUrl: "https://images.unsplash.com/photo-1551892589-865f69869476?w=400",
        },
        {
          name: "Spicy Fried Chicken",
          description: "Crispy fried chicken with spicy seasoning and herbs",
          price: "45.7",
          imageUrl: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400",
        },
        {
          name: "Grilled Steak",
          description: "Delicious beef steak grilled to perfection with herbs",
          price: "80.0",
          imageUrl: "https://images.unsplash.com/photo-1558030006-450675393462?w=400",
        },
        {
          name: "Spaghetti Carbonara",
          description: "Classic Italian pasta with creamy carbonara sauce",
          price: "35.3",
          imageUrl: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400",
        },
        {
          name: "Caesar Salad",
          description: "Fresh romaine lettuce with caesar dressing and croutons",
          price: "28.5",
          imageUrl: "https://images.unsplash.com/photo-1512852939750-1305098529bf?w=400",
        },
        {
          name: "Fish Tacos",
          description: "Grilled fish with cabbage slaw and lime crema",
          price: "32.0",
          imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
        },
        {
          name: "BBQ Pulled Pork",
          description: "Slow-cooked pulled pork with coleslaw and pickles",
          price: "38.5",
          imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400",
        },
        {
          name: "Mushroom Burger",
          description: "Juicy beef burger with sautéed mushrooms and swiss cheese",
          price: "42.0",
          imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
        }
      ];

      lunchItems.forEach(item => {
        const id = randomUUID();
        this.menuItems.set(id, {
          id,
          categoryId: lunchCategoryId,
          name: item.name,
          description: item.description,
          price: item.price,
          imageUrl: item.imageUrl,
          isAvailable: true,
          stockCount: 12,
        });
      });
    }

    // Breakfast items
    const breakfastCategoryId = allCategories.find(c => c.name === "Breakfast")?.id;
    if (breakfastCategoryId) {
      const breakfastItems = [
        {
          name: "Classic Pancakes",
          description: "Fluffy pancakes served with maple syrup and butter",
          price: "18.5",
          imageUrl: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400",
        },
        {
          name: "Eggs Benedict",
          description: "Poached eggs on toasted English muffin with hollandaise",
          price: "22.0",
          imageUrl: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400",
        },
        {
          name: "Avocado Toast",
          description: "Fresh avocado on sourdough with cherry tomatoes",
          price: "16.7",
          imageUrl: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400",
        },
        {
          name: "French Toast",
          description: "Thick-cut brioche with cinnamon and vanilla",
          price: "19.5",
          imageUrl: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400",
        },
        {
          name: "Breakfast Burrito",
          description: "Scrambled eggs, cheese, bacon, and hash browns",
          price: "21.0",
          imageUrl: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400",
        },
        {
          name: "Oatmeal Bowl",
          description: "Steel-cut oats with fresh berries and honey",
          price: "14.5",
          imageUrl: "https://images.unsplash.com/photo-1571197119282-7c4e2b1f8c5a?w=400",
        },
        {
          name: "Croissant Sandwich",
          description: "Flaky croissant with ham, cheese, and scrambled eggs",
          price: "17.0",
          imageUrl: "https://images.unsplash.com/photo-1555507036-ab794f575edb?w=400",
        }
      ];

      breakfastItems.forEach(item => {
        const id = randomUUID();
        this.menuItems.set(id, {
          id,
          categoryId: breakfastCategoryId,
          name: item.name,
          description: item.description,
          price: item.price,
          imageUrl: item.imageUrl,
          isAvailable: true,
          stockCount: 15,
        });
      });
    }

    // Dinner items
    const dinnerCategoryId = allCategories.find(c => c.name === "Dinner")?.id;
    if (dinnerCategoryId) {
      const dinnerItems = [
        {
          name: "Salmon Teriyaki",
          description: "Grilled salmon with teriyaki glaze and steamed vegetables",
          price: "65.0",
          imageUrl: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400",
        },
        {
          name: "Beef Wellington",
          description: "Classic beef wellington with mushroom duxelles",
          price: "95.0",
          imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
        },
        {
          name: "Lobster Thermidor",
          description: "Fresh lobster in rich creamy sauce with cheese",
          price: "85.5",
          imageUrl: "https://images.unsplash.com/photo-1559737558-2f5a35f2d789?w=400",
        },
        {
          name: "Lamb Rack",
          description: "Herb-crusted rack of lamb with rosemary jus",
          price: "78.0",
          imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
        },
        {
          name: "Duck Confit",
          description: "Slow-cooked duck leg with garlic and herbs",
          price: "72.5",
          imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
        },
        {
          name: "Seafood Risotto",
          description: "Creamy arborio rice with mixed seafood",
          price: "58.0",
          imageUrl: "https://images.unsplash.com/photo-1633321702671-56e74ef70e7d?w=400",
        },
        {
          name: "Filet Mignon",
          description: "Premium beef tenderloin with red wine reduction",
          price: "89.0",
          imageUrl: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400",
        }
      ];

      dinnerItems.forEach(item => {
        const id = randomUUID();
        this.menuItems.set(id, {
          id,
          categoryId: dinnerCategoryId,
          name: item.name,
          description: item.description,
          price: item.price,
          imageUrl: item.imageUrl,
          isAvailable: true,
          stockCount: 8,
        });
      });
    }

    // Beverages
    const beveragesCategoryId = allCategories.find(c => c.name === "Beverages")?.id;
    if (beveragesCategoryId) {
      const beverageItems = [
        {
          name: "Fresh Orange Juice",
          description: "Freshly squeezed orange juice",
          price: "8.5",
          imageUrl: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=400",
        },
        {
          name: "Cappuccino",
          description: "Rich espresso with steamed milk foam",
          price: "6.0",
          imageUrl: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
        },
        {
          name: "Green Smoothie",
          description: "Healthy green smoothie with spinach and fruits",
          price: "12.0",
          imageUrl: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400",
        },
        {
          name: "Iced Latte",
          description: "Cold brew coffee with milk and ice",
          price: "7.5",
          imageUrl: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
        },
        {
          name: "Fresh Lemonade",
          description: "House-made lemonade with fresh lemons",
          price: "5.5",
          imageUrl: "https://images.unsplash.com/photo-1523371683702-bed31c65c4d3?w=400",
        },
        {
          name: "Herbal Tea",
          description: "Selection of premium herbal teas",
          price: "4.5",
          imageUrl: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400",
        },
        {
          name: "Craft Beer",
          description: "Local craft beer on tap",
          price: "9.0",
          imageUrl: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400",
        },
        {
          name: "House Wine",
          description: "Red or white wine by the glass",
          price: "11.0",
          imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400",
        }
      ];

      beverageItems.forEach(item => {
        const id = randomUUID();
        this.menuItems.set(id, {
          id,
          categoryId: beveragesCategoryId,
          name: item.name,
          description: item.description,
          price: item.price,
          imageUrl: item.imageUrl,
          isAvailable: true,
          stockCount: 20,
        });
      });
    }

    // Desserts
    const dessertsCategoryId = allCategories.find(c => c.name === "Desserts")?.id;
    if (dessertsCategoryId) {
      const dessertItems = [
        {
          name: "Chocolate Lava Cake",
          description: "Warm chocolate cake with molten center",
          price: "14.5",
          imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400",
        },
        {
          name: "Tiramisu",
          description: "Classic Italian dessert with coffee and mascarpone",
          price: "12.0",
          imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400",
        },
        {
          name: "Crème Brûlée",
          description: "Classic French custard with caramelized sugar top",
          price: "13.5",
          imageUrl: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=400",
        },
        {
          name: "New York Cheesecake",
          description: "Rich and creamy cheesecake with berry compote",
          price: "11.5",
          imageUrl: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400",
        },
        {
          name: "Ice Cream Sundae",
          description: "Vanilla ice cream with chocolate sauce and nuts",
          price: "8.0",
          imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400",
        }
      ];

      dessertItems.forEach(item => {
        const id = randomUUID();
        this.menuItems.set(id, {
          id,
          categoryId: dessertsCategoryId,
          name: item.name,
          description: item.description,
          price: item.price,
          imageUrl: item.imageUrl,
          isAvailable: true,
          stockCount: 10,
        });
      });
    }

    // Snacks & Appetizers
    const snacksCategoryId = randomUUID();
    this.categories.set(snacksCategoryId, {
      id: snacksCategoryId,
      name: "Snacks",
      icon: "fas fa-cookie-bite",
      isActive: true,
    });

    const snackItems = [
      {
        name: "Buffalo Wings",
        description: "Spicy buffalo wings with ranch dipping sauce",
        price: "16.5",
        imageUrl: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400",
      },
      {
        name: "Mozzarella Sticks",
        description: "Crispy breaded mozzarella with marinara sauce",
        price: "12.0",
        imageUrl: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400",
      },
      {
        name: "Loaded Nachos",
        description: "Tortilla chips with cheese, jalapeños, and sour cream",
        price: "14.0",
        imageUrl: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400",
      },
      {
        name: "Onion Rings",
        description: "Golden crispy onion rings with spicy aioli",
        price: "9.5",
        imageUrl: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400",
      }
    ];

    snackItems.forEach(item => {
      const id = randomUUID();
      this.menuItems.set(id, {
        id,
        categoryId: snacksCategoryId,
        name: item.name,
        description: item.description,
        price: item.price,
        imageUrl: item.imageUrl,
        isAvailable: true,
        stockCount: 15,
      });
    });

    // Initialize sample member
    const memberId = randomUUID();
    const hashedPin = await bcrypt.hash("1234", 10);
    this.members.set(memberId, {
      id: memberId,
      name: "Sarah Wilson",
      email: "sarah@example.com",
      phone: "+1234567890",
      cardNumber: "4521",
      encryptedUrl: `encrypted_${randomUUID()}`,
      pin: hashedPin,
      plan: "vip",
      balance: "156.80",
      cashback: "23.40",
      birthday: new Date("1990-05-15"),
      anniversary: new Date("2020-08-20"),
      isActive: true,
      createdAt: new Date(),
    });

    // Initialize settings
    const settings = [
      { key: "solo_cashback_rate", value: "2", description: "Solo plan cashback percentage" },
      { key: "family_cashback_rate", value: "5", description: "Family plan cashback percentage" },
      { key: "vip_cashback_rate", value: "10", description: "VIP plan cashback percentage" },
      { key: "tax_rate", value: "8", description: "Tax percentage" },
      { key: "birthday_discount", value: "15", description: "Birthday discount percentage" },
      { key: "anniversary_discount", value: "10", description: "Anniversary discount percentage" }
    ];

    settings.forEach(setting => {
      const id = randomUUID();
      this.settings.set(id, {
        id,
        key: setting.key,
        value: setting.value,
        description: setting.description,
      });
    });
  }

  // Members
  async getMember(id: string): Promise<Member | undefined> {
    return this.members.get(id);
  }

  async getMemberByCardNumber(cardNumber: string): Promise<Member | undefined> {
    return Array.from(this.members.values()).find(m => m.cardNumber === cardNumber);
  }

  async getMemberByEncryptedUrl(encryptedUrl: string): Promise<Member | undefined> {
    return Array.from(this.members.values()).find(m => m.encryptedUrl === encryptedUrl);
  }

  async createMember(insertMember: InsertMember): Promise<Member> {
    const id = randomUUID();
    const member: Member = {
      ...insertMember,
      id,
      email: insertMember.email ?? null,
      phone: insertMember.phone ?? null,
      birthday: insertMember.birthday ?? null,
      anniversary: insertMember.anniversary ?? null,
      createdAt: new Date(),
      isActive: insertMember.isActive ?? true,
      plan: insertMember.plan ?? "solo",
      balance: insertMember.balance ?? "0.00",
      cashback: insertMember.cashback ?? "0.00",
    };
    this.members.set(id, member);
    return member;
  }

  async updateMember(id: string, updates: Partial<Member>): Promise<Member | undefined> {
    const member = this.members.get(id);
    if (!member) return undefined;

    const updatedMember = { ...member, ...updates };
    this.members.set(id, updatedMember);
    return updatedMember;
  }

  async getAllMembers(): Promise<Member[]> {
    return Array.from(this.members.values());
  }

  // Menu Categories
  async getAllCategories(): Promise<MenuCategory[]> {
    return Array.from(this.categories.values()).filter(c => c.isActive);
  }

  async createCategory(insertCategory: InsertMenuCategory): Promise<MenuCategory> {
    const id = randomUUID();
    const category: MenuCategory = {
      ...insertCategory,
      id,
      isActive: insertCategory.isActive ?? true,
    };
    this.categories.set(id, category);
    return category;
  }

  // Menu Items
  async getMenuItemsByCategory(categoryId: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(
      item => item.categoryId === categoryId && item.isAvailable
    );
  }

  async getAllMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(item => item.isAvailable);
  }

  async getMenuItem(id: string): Promise<MenuItem | undefined> {
    return this.menuItems.get(id);
  }

  async createMenuItem(insertItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const item: MenuItem = {
      ...insertItem,
      id,
      description: insertItem.description ?? null,
      imageUrl: insertItem.imageUrl ?? null,
      isAvailable: insertItem.isAvailable ?? true,
      stockCount: insertItem.stockCount ?? 0,
    };
    this.menuItems.set(id, item);
    return item;
  }

  async updateMenuItem(id: string, updates: Partial<MenuItem>): Promise<MenuItem | undefined> {
    const item = this.menuItems.get(id);
    if (!item) return undefined;

    const updatedItem = { ...item, ...updates };
    this.menuItems.set(id, updatedItem);
    return updatedItem;
  }

  // Transactions
  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = {
      ...insertTransaction,
      id,
      description: insertTransaction.description ?? null,
      memberId: insertTransaction.memberId ?? null,
      invoiceId: insertTransaction.invoiceId ?? null,
      createdAt: new Date(),
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async getMemberTransactions(memberId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter(t => t.memberId === memberId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  // Invoices
  async createInvoice(insertInvoice: InsertInvoice): Promise<Invoice> {
    const id = randomUUID();
    const invoice: Invoice = {
      ...insertInvoice,
      id,
      memberId: insertInvoice.memberId ?? null,
      discount: insertInvoice.discount ?? "0.00",
      cashbackEarned: insertInvoice.cashbackEarned ?? "0.00",
      cashbackUsed: insertInvoice.cashbackUsed ?? "0.00",
      cardAmount: insertInvoice.cardAmount ?? "0.00",
      cashAmount: insertInvoice.cashAmount ?? "0.00",
      createdAt: new Date(),
    };
    this.invoices.set(id, invoice);
    return invoice;
  }

  async getInvoice(id: string): Promise<Invoice | undefined> {
    return this.invoices.get(id);
  }

  async getMemberInvoices(memberId: string): Promise<Invoice[]> {
    return Array.from(this.invoices.values())
      .filter(i => i.memberId === memberId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  
  async getAllInvoices(): Promise<Invoice[]> {
    return Array.from(this.invoices.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  // Admins
  async getAdminByUsername(username: string): Promise<Admin | undefined> {
    return Array.from(this.admins.values()).find(a => a.username === username && a.isActive);
  }

  async createAdmin(insertAdmin: InsertAdmin): Promise<Admin> {
    const id = randomUUID();
    const admin: Admin = {
      ...insertAdmin,
      id,
      role: insertAdmin.role ?? "operator",
      isActive: insertAdmin.isActive ?? true,
    };
    this.admins.set(id, admin);
    return admin;
  }

  // Settings
  async getSetting(key: string): Promise<Setting | undefined> {
    return Array.from(this.settings.values()).find(s => s.key === key);
  }

  async setSetting(insertSetting: InsertSetting): Promise<Setting> {
    const existing = await this.getSetting(insertSetting.key);
    if (existing) {
      const updated = { ...existing, value: insertSetting.value };
      this.settings.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const setting: Setting = {
        ...insertSetting,
        id,
        description: insertSetting.description ?? null,
      };
      this.settings.set(id, setting);
      return setting;
    }
  }

  async getAllSettings(): Promise<Setting[]> {
    return Array.from(this.settings.values());
  }
}

export const storage = new MemStorage();