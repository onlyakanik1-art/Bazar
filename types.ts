
export type UserRole = 'owner' | 'manager' | 'staff';

export interface User {
  id: string;
  email: string;
  businessName: string;
  role: UserRole;
}

export interface Product {
  id: string;
  userId: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  cost: number;
  lastUpdated: string;
}

export interface Sale {
  id: string;
  userId: string;
  customerId?: string;
  total: number;
  items: { productId: string; quantity: number; price: number }[];
  date: string;
  paymentMethod: 'cash' | 'card' | 'online';
}

export interface Customer {
  id: string;
  userId: string;
  name: string;
  phone: string;
  email?: string;
  totalSpent: number;
}

export interface Expense {
  id: string;
  userId: string;
  category: string;
  amount: number;
  description: string;
  date: string;
}

export type ViewType = 'dashboard' | 'inventory' | 'sales' | 'customers' | 'expenses' | 'reports' | 'settings';
