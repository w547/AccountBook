import { cn } from '@/lib/utils'
import { Inbox } from 'lucide-react'

interface EmptyProps {
  message?: string
}

// Empty component
export default function Empty({ message = '暂无数据' }: EmptyProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-slate-400')}>
      <Inbox className="w-16 h-16 mb-4 text-slate-300" />
      <p className="text-sm">{message}</p>
    </div>
  )
}
