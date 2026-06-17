## 1. 架构设计

```mermaid
graph TD
    Frontend["前端 (React + TypeScript)"]
    State["状态管理 (Zustand)"]
    Storage["本地存储 (localStorage)"]
    UI["UI组件 (Tailwind CSS + Lucide Icons)"]
    Charts["图表库 (Recharts)"]
    
    Frontend --> State
    Frontend --> UI
    Frontend --> Charts
    State --> Storage
```

## 2. 技术描述
- **前端**: React@18 + TypeScript + TailwindCSS@3 + Vite
- **初始化工具**: vite-init
- **后端**: 无（纯前端应用，数据存储在localStorage）
- **状态管理**: Zustand
- **图表库**: Recharts
- **图标**: Lucide React

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 记账记录首页 |
| /stats | 统计分析页 |
| /categories | 分类管理页 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    TRANSACTION {
        string id
        string type "income/expense"
        string categoryId
        number amount
        string note
        string date
        number timestamp
    }
    
    CATEGORY {
        string id
        string name
        string type "income/expense"
        string icon
        string color
    }
```

### 4.2 数据结构示例

```typescript
interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  icon: string;
  color: string;
}

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  categoryId: string;
  amount: number;
  note: string;
  date: string;
  timestamp: number;
}
```

### 4.3 初始数据

**默认分类**：
- 支出：餐饮、交通、购物、娱乐、医疗、教育、住房、其他
- 收入：工资、奖金、投资、兼职、红包、其他
