import { useState } from 'react';
import { Plus, Trash2, Edit, X, Check } from 'lucide-react';
import { useStore } from '@/store';
import { getIcon, iconMap } from '@/lib/icons';
import { cn } from '@/lib/utils';

const COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
  '#22c55e', '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6',
  '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899',
];

const ICON_OPTIONS = Object.keys(iconMap).filter((key) => 
  !['X', 'Check', 'Plus', 'Trash2', 'Edit'].includes(key)
);

export default function Categories() {
  const { categories, addCategory, updateCategory, deleteCategory, clearAllData } = useStore();
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    icon: 'MoreHorizontal',
    color: '#0ea5e9',
  });

  const filteredCategories = categories.filter((c) => c.type === type);

  const handleOpenModal = (category?: typeof categories[0]) => {
    if (category) {
      setEditingId(category.id);
      setFormData({
        name: category.name,
        icon: category.icon,
        color: category.color,
      });
    } else {
      setEditingId(null);
      setFormData({
        name: '',
        icon: 'MoreHorizontal',
        color: '#0ea5e9',
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name.trim()) return;

    if (editingId) {
      updateCategory(editingId, formData);
    } else {
      addCategory({
        ...formData,
        type,
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 px-4 py-8 text-white">
        <h1 className="text-2xl font-bold mb-6">分类管理</h1>
        
        {/* Type Toggle */}
        <div className="flex bg-white/20 backdrop-blur rounded-xl p-1">
          <button
            onClick={() => setType('expense')}
            className={cn(
              'flex-1 py-2 rounded-lg text-sm font-medium transition-all',
              type === 'expense'
                ? 'bg-white text-red-600 shadow-sm'
                : 'text-white/80'
            )}
          >
            支出分类
          </button>
          <button
            onClick={() => setType('income')}
            className={cn(
              'flex-1 py-2 rounded-lg text-sm font-medium transition-all',
              type === 'income'
                ? 'bg-white text-green-600 shadow-sm'
                : 'text-white/80'
            )}
          >
            收入分类
          </button>
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        {/* Categories List */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {filteredCategories.map((category) => {
            const Icon = getIcon(category.icon);
            return (
              <div
                key={category.id}
                className="flex items-center justify-between px-4 py-3 border-b border-slate-100 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: category.color + '20' }}
                  >
                    <Icon className="w-5 h-5" style={{ color: category.color }} />
                  </div>
                  <span className="font-medium text-slate-800">{category.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenModal(category)}
                    className="p-2 text-slate-400 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteCategory(category.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Button */}
        <button
          onClick={() => handleOpenModal()}
          className="w-full py-4 bg-white text-cyan-600 font-semibold rounded-2xl shadow-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          添加分类
        </button>

        {/* Danger Zone */}
        <div className="mt-8 pt-6 border-t border-slate-200">
          <button
            onClick={() => {
              if (confirm('确定要清空所有数据吗？此操作不可恢复！')) {
                clearAllData();
              }
            }}
            className="w-full py-3 text-red-500 text-sm font-medium hover:bg-red-50 rounded-xl transition-colors"
          >
            清空所有数据
          </button>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="relative bg-white rounded-t-3xl w-full max-w-lg animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-slate-800">
                {editingId ? '编辑分类' : '添加分类'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="p-4 space-y-6">
              {/* Name */}
              <div>
                <label className="text-sm text-slate-500 mb-2 block">名称</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="输入分类名称"
                  className="w-full px-4 py-3 bg-slate-50 rounded-xl border-0 focus:ring-2 focus:ring-cyan-500"
                  autoFocus
                />
              </div>

              {/* Icon */}
              <div>
                <label className="text-sm text-slate-500 mb-3 block">图标</label>
                <div className="grid grid-cols-6 gap-2">
                  {ICON_OPTIONS.map((iconName) => {
                    const Icon = getIcon(iconName);
                    return (
                      <button
                        key={iconName}
                        type="button"
                        onClick={() => setFormData({ ...formData, icon: iconName })}
                        className={cn(
                          'p-3 rounded-xl flex items-center justify-center transition-all',
                          formData.icon === iconName
                            ? 'bg-cyan-100 text-cyan-600 ring-2 ring-cyan-500'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        )}
                      >
                        <Icon className="w-5 h-5" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color */}
              <div>
                <label className="text-sm text-slate-500 mb-3 block">颜色</label>
                <div className="grid grid-cols-8 gap-2">
                  {COLORS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setFormData({ ...formData, color })}
                      className={cn(
                        'w-8 h-8 rounded-full transition-all',
                        formData.color === color ? 'ring-2 ring-offset-2 ring-slate-800 scale-110' : ''
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Preview */}
              <div className="flex items-center justify-center p-4 bg-slate-50 rounded-xl">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mr-3"
                  style={{ backgroundColor: formData.color + '20' }}
                >
                  {(() => {
                    const Icon = getIcon(formData.icon);
                    return <Icon className="w-6 h-6" style={{ color: formData.color }} />;
                  })()}
                </div>
                <span className="text-lg font-medium text-slate-800">
                  {formData.name || '分类名称'}
                </span>
              </div>

              {/* Submit */}
              <button
                onClick={handleSave}
                disabled={!formData.name.trim()}
                className={cn(
                  'w-full py-4 rounded-xl font-semibold text-white transition-all',
                  formData.name.trim()
                    ? 'bg-cyan-600 hover:bg-cyan-700 active:scale-[0.98]'
                    : 'bg-slate-300 cursor-not-allowed'
                )}
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
