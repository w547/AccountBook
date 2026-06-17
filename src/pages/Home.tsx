import { useState, useMemo } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useStore } from '@/store';
import { getIcon } from '@/lib/icons';
import AddTransactionModal from '@/components/AddTransactionModal';
import Empty from '@/components/Empty';

export default function Home() {
  const { transactions, categories, deleteTransaction } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { income, expense, balance } = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
      const date = new Date(t.date);
      if (date.getMonth() === currentMonth && date.getFullYear() === currentYear) {
        if (t.type === 'income') income += t.amount;
        else expense += t.amount;
      }
    });

    return { income, expense, balance: income - expense };
  }, [transactions]);

  const groupedTransactions = useMemo(() => {
    const groups: Record<string, typeof transactions> = {};
    transactions.forEach((t) => {
      if (!groups[t.date]) groups[t.date] = [];
      groups[t.date].push(t);
    });
    return groups;
  }, [transactions]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return '今天';
    if (date.toDateString() === yesterday.toDateString()) return '昨天';

    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const getCategoryById = (id: string) => categories.find((c) => c.id === id);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 px-4 py-8 text-white">
        <h1 className="text-2xl font-bold mb-6">我的账本</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/20 backdrop-blur rounded-2xl p-4">
            <p className="text-white/80 text-xs mb-1">收入</p>
            <p className="text-xl font-bold text-green-200">¥{income.toFixed(2)}</p>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-2xl p-4">
            <p className="text-white/80 text-xs mb-1">支出</p>
            <p className="text-xl font-bold text-red-200">¥{expense.toFixed(2)}</p>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-2xl p-4">
            <p className="text-white/80 text-xs mb-1">结余</p>
            <p className={cn('text-xl font-bold', balance >= 0 ? 'text-green-200' : 'text-red-200')}>
              ¥{balance.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="px-4 py-6">
        {Object.keys(groupedTransactions).length === 0 ? (
          <Empty message="暂无记账记录，点击下方按钮开始记账吧" />
        ) : (
          Object.entries(groupedTransactions).map(([date, items]) => (
            <div key={date} className="mb-6">
              <h3 className="text-sm text-slate-500 mb-3 font-medium">{formatDate(date)}</h3>
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {items.map((transaction) => {
                  const category = getCategoryById(transaction.categoryId);
                  const Icon = category ? getIcon(category.icon) : getIcon('MoreHorizontal');
                  
                  return (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between px-4 py-3 border-b border-slate-100 last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: category?.color + '20' }}
                        >
                          <Icon className="w-5 h-5" style={{ color: category?.color }} />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{category?.name || '未分类'}</p>
                          {transaction.note && (
                            <p className="text-xs text-slate-400">{transaction.note}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            'font-bold text-lg',
                            transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                          )}
                        >
                          {transaction.type === 'income' ? '+' : '-'}¥{transaction.amount.toFixed(2)}
                        </span>
                        <button
                          onClick={() => deleteTransaction(transaction.id)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-cyan-600 hover:bg-cyan-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
      >
        <Plus className="w-7 h-7" />
      </button>

      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

// 添加缺失的 cn 导入或实现
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}
