import { useMemo, useState } from 'react';
import { useStore } from '@/store';
import { getIcon } from '@/lib/icons';
import Empty from '@/components/Empty';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function Stats() {
  const { transactions, categories } = useStore();
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [period, setPeriod] = useState<'7d' | '30d'>('30d');

  const { trendData, categoryData, total } = useMemo(() => {
    const now = new Date();
    const days = period === '7d' ? 7 : 30;
    const filteredTransactions = transactions.filter((t) => {
      const date = new Date(t.date);
      const diff = (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24);
      return t.type === type && diff <= days && diff >= 0;
    });

    // Trend data
    const trendMap: Record<string, number> = {};
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      trendMap[dateStr] = 0;
    }

    filteredTransactions.forEach((t) => {
      trendMap[t.date] = (trendMap[t.date] || 0) + t.amount;
    });

    const trendData = Object.entries(trendMap).map(([date, amount]) => ({
      date: `${new Date(date).getMonth() + 1}/${new Date(date).getDate()}`,
      amount,
    }));

    // Category data
    const categoryMap: Record<string, number> = {};
    filteredTransactions.forEach((t) => {
      categoryMap[t.categoryId] = (categoryMap[t.categoryId] || 0) + t.amount;
    });

    const categoryData = Object.entries(categoryMap)
      .map(([categoryId, amount]) => {
        const category = categories.find((c) => c.id === categoryId);
        return {
          name: category?.name || '未分类',
          amount,
          color: category?.color || '#94a3b8',
        };
      })
      .sort((a, b) => b.amount - a.amount);

    const total = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);

    return { trendData, categoryData, total };
  }, [transactions, categories, type, period]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 px-4 py-8 text-white">
        <h1 className="text-2xl font-bold mb-6">统计分析</h1>
        
        {/* Total Card */}
        <div className="bg-white/20 backdrop-blur rounded-2xl p-6">
          <p className="text-white/80 text-sm mb-1">
            {period === '7d' ? '近7天' : '近30天'}{type === 'expense' ? '支出' : '收入'}
          </p>
          <p className={cn(
            'text-3xl font-bold',
            type === 'expense' ? 'text-red-200' : 'text-green-200'
          )}>
            ¥{total.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Controls */}
        <div className="flex gap-3">
          <div className="flex bg-slate-100 rounded-xl p-1 flex-1">
            <button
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
          <div className="flex bg-slate-100 rounded-xl p-1">
            <button
              onClick={() => setPeriod('7d')}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                period === '7d'
                  ? 'bg-white text-cyan-600 shadow-sm'
                  : 'text-slate-500'
              )}
            >
              7天
            </button>
            <button
              onClick={() => setPeriod('30d')}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                period === '30d'
                  ? 'bg-white text-cyan-600 shadow-sm'
                  : 'text-slate-500'
              )}
            >
              30天
            </button>
          </div>
        </div>

        {transactions.length === 0 ? (
          <Empty message="暂无数据，快去记一笔吧" />
        ) : (
          <>
            {/* Trend Chart */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="font-semibold text-slate-800 mb-4">收支趋势</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                      dataKey="date"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#94a3b8' }}
                      dy={10}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#94a3b8' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                      }}
                      formatter={(value: number) => [`¥${value.toFixed(2)}`, '金额']}
                    />
                    <Bar
                      dataKey="amount"
                      fill={type === 'expense' ? '#ef4444' : '#22c55e'}
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Pie Chart */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="font-semibold text-slate-800 mb-4">分类统计</h3>
              <div className="flex items-center gap-6">
                <div className="h-48 flex-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="amount"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number) => [`¥${value.toFixed(2)}`, '金额']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 space-y-2">
                  {categoryData.slice(0, 5).map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm text-slate-600">{item.name}</span>
                      </div>
                      <span className="text-sm font-medium text-slate-800">
                        ¥{item.amount.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Category List */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="font-semibold text-slate-800 mb-4">详细分类</h3>
              <div className="space-y-3">
                {categoryData.map((item) => {
                  const category = categories.find((c) => c.name === item.name);
                  const Icon = category ? getIcon(category.icon) : getIcon('MoreHorizontal');
                  const percentage = total > 0 ? (item.amount / total) * 100 : 0;

                  return (
                    <div key={item.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: item.color + '20' }}
                          >
                            <Icon className="w-4 h-4" style={{ color: item.color }} />
                          </div>
                          <span className="text-sm font-medium text-slate-700">{item.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-slate-800">
                            ¥{item.amount.toFixed(2)}
                          </p>
                          <p className="text-xs text-slate-400">{percentage.toFixed(1)}%</p>
                        </div>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${percentage}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// 添加缺失的 cn 函数
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}
