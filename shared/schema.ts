import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const members = pgTable("members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  cardNumber: text("card_number").notNull().unique(),
  encryptedUrl: text("encrypted_url").notNull(),
  pin: text("pin").notNull(), // hashed PIN
  plan: text("plan").notNull().default("solo"), // solo, family, vip
  balance: decimal("balance", { precision: 10, scale: 2 }).notNull().default("0.00"),
  cashback: decimal("cashback", { precision: 10, scale: 2 }).notNull().default("0.00"),
  birthday: timestamp("birthday"),
  anniversary: timestamp("anniversary"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const menuCategories = pgTable("menu_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  icon: text("icon").notNull(),
  isActive: boolean("is_active").notNull().default(true),
});

export const menuItems = pgTable("menu_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  categoryId: varchar("category_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  imageUrl: text("image_url"),
  isAvailable: boolean("is_available").notNull().default(true),
  stockCount: integer("stock_count").notNull().default(0),
});

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  memberId: varchar("member_id"),
  type: text("type").notNull(), // purchase, deposit, cashback_earned, cashback_used
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  description: text("description"),
  invoiceId: varchar("invoice_id"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const invoices = pgTable("invoices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  memberId: varchar("member_id"),
  items: text("items").notNull(), // JSON string of order items
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  tax: decimal("tax", { precision: 10, scale: 2 }).notNull(),
  discount: decimal("discount", { precision: 10, scale: 2 }).notNull().default("0.00"),
  cashbackEarned: decimal("cashback_earned", { precision: 10, scale: 2 }).notNull().default("0.00"),
  cashbackUsed: decimal("cashback_used", { precision: 10, scale: 2 }).notNull().default("0.00"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: text("payment_method").notNull(),
  cardAmount: decimal("card_amount", { precision: 10, scale: 2 }).notNull().default("0.00"),
  cashAmount: decimal("cash_amount", { precision: 10, scale: 2 }).notNull().default("0.00"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const admins = pgTable("admins", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("operator"), // admin, operator
  name: text("name").notNull(),
  isActive: boolean("is_active").notNull().default(true),
});

export const settings = pgTable("settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  description: text("description"),
});

// Insert schemas
export const insertMemberSchema = createInsertSchema(members).omit({
  id: true,
  createdAt: true,
});

export const insertMenuCategorySchema = createInsertSchema(menuCategories).omit({
  id: true,
});

export const insertMenuItemSchema = createInsertSchema(menuItems).omit({
  id: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
});

export const insertInvoiceSchema = createInsertSchema(invoices).omit({
  id: true,
  createdAt: true,
});

export const insertAdminSchema = createInsertSchema(admins).omit({
  id: true,
});

export const insertSettingSchema = createInsertSchema(settings).omit({
  id: true,
});

// Types
export type Member = typeof members.$inferSelect;
export type InsertMember = z.infer<typeof insertMemberSchema>;
export type MenuCategory = typeof menuCategories.$inferSelect;
export type InsertMenuCategory = z.infer<typeof insertMenuCategorySchema>;
export type MenuItem = typeof menuItems.$inferSelect;
export type InsertMenuItem = z.infer<typeof insertMenuItemSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Invoice = typeof invoices.$inferSelect;
export type InsertInvoice = z.infer<typeof insertInvoiceSchema>;
export type Admin = typeof admins.$inferSelect;
export type InsertAdmin = z.infer<typeof insertAdminSchema>;
export type Setting = typeof settings.$inferSelect;
export type InsertSetting = z.infer<typeof insertSettingSchema>;

// Additional schemas for API requests
export const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export const memberCardScanSchema = z.object({
  cardNumber: z.string().optional(),
  encryptedUrl: z.string().optional(),
});

export const pinValidationSchema = z.object({
  memberId: z.string(),
  pin: z.string().length(4),
});

export const orderItemSchema = z.object({
  menuItemId: z.string(),
  quantity: z.number().min(1),
  notes: z.string().optional(),
});

export const createOrderSchema = z.object({
  memberId: z.string().optional(),
  items: z.array(orderItemSchema),
  paymentMethod: z.enum(["card", "cash", "split"]),
  cardAmount: z.number().optional(),
  cashAmount: z.number().optional(),
  pin: z.string().optional(),
});

export type LoginRequest = z.infer<typeof loginSchema>;
export type MemberCardScan = z.infer<typeof memberCardScanSchema>;
export type PinValidation = z.infer<typeof pinValidationSchema>;
export type OrderItem = z.infer<typeof orderItemSchema>;
export type CreateOrder = z.infer<typeof createOrderSchema>;
