import { useState, useEffect } from 'react';
import { X, Calendar } from 'lucide-react';
import { useStore } from '@/store';
import { getIcon } from '@/lib/icons';
import { cn } from '@/lib/utils';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddTransactionModal({ isOpen, onClose }: AddTransactionModalProps) {
  const { categories, addTransaction } = useStore();
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    if (isOpen) {
      const filtered = categories.filter((c) => c.type === type);
      if (filtered.length > 0 && !filtered.find((c) => c.id === categoryId)) {
        setCategoryId(filtered[0].id);
      }
    }
  }, [isOpen, type, categories, categoryId]);

  const filteredCategories = categories.filter((c) => c.type === type);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !categoryId) return;

    addTransaction({
      type,
      categoryId,
      amount: parseFloat(amount),
      note,
      date,
    });

    // Reset form
    setAmount('');
    setNote('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-t-3xl w-full max-w-lg animate-in slide-in-from-bottom">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-800">记一笔</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-6">
          {/* Type Toggle */}
          <div className="flex bg-slate-100 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setType('expense')}
              className={cn(
                'flex-1 py-2 rounded-lg text-sm font-medium transition-all',
                type === 'expense'
                  ? 'bg-white text-red-600 shadow-sm'
                  : 'text-slate-500'
              )}
            >
              支出
            </button>
            <button
              type="button"
              onClick={() => setType('income')}
              className={cn(
                'flex-1 py-2 rounded-lg text-sm font-medium transition-all',
                type === 'income'
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-slate-500'
              )}
            >
              收入
            </button>
          </div>

          {/* Amount Input */}
          <div>
            <label className="text-sm text-slate-500 mb-2 block">金额</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">¥</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-4 text-3xl font-bold text-center bg-slate-50 rounded-xl border-0 focus:ring-2 focus:ring-cyan-500"
                autoFocus
              />
            </div>
          </div>

          {/* Categories */}
          <div>
            <label className="text-sm text-slate-500 mb-3 block">分类</label>
            <div className="grid grid-cols-4 gap-3">
              {filteredCategories.map((category) => {
                const Icon = getIcon(category.icon);
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setCategoryId(category.id)}
                    className={cn(
                      'flex flex-col items-center gap-2 p-3 rounded-xl transition-all',
                      categoryId === category.id
                        ? 'bg-cyan-50 ring-2 ring-cyan-500'
                        : 'bg-slate-50 hover:bg-slate-100'
                    )}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: category.color + '20' }}
                    >
                      <Icon className="w-5 h-5" style={{ color: category.color }} />
                    </div>
                    <span className="text-xs text-slate-700">{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="text-sm text-slate-500 mb-2 block">备注</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="添加备注（可选）"
              className="w-full px-4 py-3 bg-slate-50 rounded-xl border-0 focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          {/* Date */}
          <div>
            <label className="text-sm text-slate-500 mb-2 block">日期</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl border-0 focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!amount || !categoryId}
            className={cn(
              'w-full py-4 rounded-xl font-semibold text-white transition-all',
              amount && categoryId
                ? 'bg-cyan-600 hover:bg-cyan-700 active:scale-[0.98]'
                : 'bg-slate-300 cursor-not-allowed'
            )}
          >
            保存
          </button>
        </form>
      </div>
    </div>
  );
}
