
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Auth from './views/Auth';
import Dashboard from './views/Dashboard';
import Inventory from './views/Inventory';
import Reports from './views/Reports';
import Expenses from './views/Expenses';
import Sales from './views/Sales';
import Customers from './views/Customers';
import Settings from './views/Settings';
import { User, ViewType, Product, Customer, Expense, Sale } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [isLoading, setIsLoading] = useState(true);

  // Business State
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);

  // Initialization & Persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('ak_bazar_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const loadData = () => {
      const p = localStorage.getItem('ak_bazar_products');
      const c = localStorage.getItem('ak_bazar_customers');
      const e = localStorage.getItem('ak_bazar_expenses');
      const s = localStorage.getItem('ak_bazar_sales');

      if (p) setProducts(JSON.parse(p));
      else setProducts([
        { id: '1', userId: '1', name: 'প্রিমিয়াম কফি বিনস', category: 'মুদি মালামাল', stock: 12, price: 500, cost: 350, lastUpdated: new Date().toISOString() },
        { id: '2', userId: '1', name: 'অর্গানিক দুধ ১ লিটার', category: 'দুগ্ধজাত পণ্য', stock: 5, price: 90, cost: 75, lastUpdated: new Date().toISOString() }
      ]);

      if (c) setCustomers(JSON.parse(c));
      else setCustomers([
        { id: '1', userId: '1', name: 'রহিম সাহেব', phone: '01712345678', totalSpent: 0 }
      ]);

      if (e) setExpenses(JSON.parse(e));
      if (s) setSales(JSON.parse(s));
    };

    loadData();
    setIsLoading(false);
  }, []);

  // Save to localStorage on changes (Fixed: Always save to handle empty states)
  useEffect(() => { localStorage.setItem('ak_bazar_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('ak_bazar_customers', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('ak_bazar_expenses', JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem('ak_bazar_sales', JSON.stringify(sales)); }, [sales]);

  const handleLogin = (email: string, businessName: string) => {
    const newUser: User = { id: '1', email, businessName, role: 'owner' };
    setUser(newUser);
    localStorage.setItem('ak_bazar_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ak_bazar_user');
  };

  // --- Products Mutators ---
  const addProduct = (data: Omit<Product, 'id' | 'userId' | 'lastUpdated'>) => {
    const newProduct: Product = { ...data, id: Math.random().toString(36).substring(2, 9), userId: user?.id || '1', lastUpdated: new Date().toISOString() };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (id: string, data: Partial<Product>) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...data, lastUpdated: new Date().toISOString() } : p));
  };

  const deleteProduct = (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি এই পণ্যটি মুছে ফেলতে চান?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  // --- Customers Mutators ---
  const addCustomer = (data: Omit<Customer, 'id' | 'userId'>) => {
    const newCustomer: Customer = { ...data, id: Math.random().toString(36).substring(2, 9), userId: user?.id || '1' };
    setCustomers([...customers, newCustomer]);
  };

  const updateCustomer = (id: string, data: Partial<Customer>) => {
    setCustomers(customers.map(c => c.id === id ? { ...c, ...data } : c));
  };

  const deleteCustomer = (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি এই ক্রেতাকে মুছে ফেলতে চান?')) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  // --- Expenses Mutators ---
  const addExpense = (data: Omit<Expense, 'id' | 'userId'>) => {
    const newExpense: Expense = { ...data, id: Math.random().toString(36).substring(2, 9), userId: user?.id || '1' };
    setExpenses([...expenses, newExpense]);
  };

  const deleteExpense = (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি এই খরচটি মুছে ফেলতে চান?')) {
      setExpenses(expenses.filter(e => e.id !== id));
    }
  };

  // --- Sales Logic ---
  const completeSale = (cart: { product: Product, quantity: number }[], customerId?: string) => {
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) * 1.05;
    
    const newSale: Sale = {
      id: Math.random().toString(36).substring(2, 9),
      userId: user?.id || '1',
      customerId,
      total,
      date: new Date().toISOString(),
      paymentMethod: 'cash',
      items: cart.map(i => ({ productId: i.product.id, quantity: i.quantity, price: i.product.price }))
    };
    setSales([newSale, ...sales]);

    // Update Stock
    setProducts(products.map(p => {
      const cartItem = cart.find(item => item.product.id === p.id);
      if (cartItem) return { ...p, stock: p.stock - cartItem.quantity };
      return p;
    }));

    // Update Customer Spending
    if (customerId) {
      setCustomers(customers.map(c => {
        if (c.id === customerId) return { ...c, totalSpent: (c.totalSpent || 0) + total };
        return c;
      }));
    }
  };

  if (isLoading) return <div className="h-screen flex items-center justify-center font-bold">লোড হচ্ছে...</div>;
  if (!user) return <Auth onLogin={handleLogin} />;

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <Dashboard products={products} sales={sales} customers={customers} />;
      case 'inventory': return <Inventory products={products} onAddProduct={addProduct} onUpdateProduct={updateProduct} onDeleteProduct={deleteProduct} />;
      case 'sales': return <Sales products={products} customers={customers} onCompleteSale={completeSale} />;
      case 'customers': return <Customers customers={customers} onAddCustomer={addCustomer} onUpdateCustomer={updateCustomer} onDeleteCustomer={deleteCustomer} />;
      case 'expenses': return <Expenses expenses={expenses} onAddExpense={addExpense} onDeleteExpense={deleteExpense} />;
      case 'reports': return <Reports sales={sales} expenses={expenses} />;
      case 'settings': return <Settings user={user} onUpdateBusinessName={(name) => setUser({...user, businessName: name})} />;
      default: return <Dashboard products={products} sales={sales} customers={customers} />;
    }
  };

  return (
    <Layout activeView={activeView} setActiveView={setActiveView} user={user} onLogout={handleLogout}>
      {renderView()}
    </Layout>
  );
};

export default App;
