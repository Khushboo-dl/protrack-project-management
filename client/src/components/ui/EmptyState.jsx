import { Inbox } from 'lucide-react'

export default function EmptyState({ title, message, icon: Icon = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 px-6 py-12 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-500 shadow-sm ring-1 ring-zinc-200">
        <Icon size={18} strokeWidth={2} aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-sm font-semibold text-zinc-900">{title}</h3>
      {message && <p className="mt-1 max-w-sm text-sm text-zinc-500">{message}</p>}
    </div>
  )
}
