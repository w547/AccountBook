import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Category, Transaction } from '@/types';

const defaultCategories: Category[] = [
  { id: '1', name: '餐饮', type: 'expense', icon: 'Utensils', color: '#f97316' },
  { id: '2', name: '交通', type: 'expense', icon: 'Car', color: '#3b82f6' },
  { id: '3', name: '购物', type: 'expense', icon: 'ShoppingBag', color: '#ec4899' },
  { id: '4', name: '娱乐', type: 'expense', icon: 'Gamepad2', color: '#a855f7' },
  { id: '5', name: '医疗', type: 'expense', icon: 'HeartPulse', color: '#ef4444' },
  { id: '6', name: '教育', type: 'expense', icon: 'GraduationCap', color: '#14b8a6' },
  { id: '7', name: '住房', type: 'expense', icon: 'Home', color: '#8b5cf6' },
  { id: '8', name: '其他支出', type: 'expense', icon: 'MoreHorizontal', color: '#6b7280' },
  { id: '9', name: '工资', type: 'income', icon: 'Briefcase', color: '#22c55e' },
  { id: '10', name: '奖金', type: 'income', icon: 'Gift', color: '#eab308' },
  { id: '11', name: '投资', type: 'income', icon: 'TrendingUp', color: '#06b6d4' },
  { id: '12', name: '兼职', type: 'income', icon: 'BriefcaseBusiness', color: '#f59e0b' },
  { id: '13', name: '红包', type: 'income', icon: 'Coins', color: '#dc2626' },
  { id: '14', name: '其他收入', type: 'income', icon: 'Plus', color: '#6b7280' },
];

interface AppState {
  categories: Category[];
  transactions: Transaction[];
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'timestamp'>) => void;
  deleteTransaction: (id: string) => void;
  clearAllData: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      categories: defaultCategories,
      transactions: [],
      
      addCategory: (category) =>
        set((state) => ({
          categories: [...state.categories, { ...category, id: Date.now().toString() }],
        })),
      
      updateCategory: (id, category) =>
        set((state) => ({
          categories: state.categories.map((c) =>
            c.id === id ? { ...c, ...category } : c
          ),
        })),
      
      deleteCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
        })),
      
      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            {
              ...transaction,
              id: Date.now().toString(),
              timestamp: Date.now(),
            },
            ...state.transactions,
          ],
        })),
      
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),
      
      clearAllData: () =>
        set({
          categories: defaultCategories,
          transactions: [],
        }),
    }),
    {
      name: 'jizhang-storage',
    }
  )
);
