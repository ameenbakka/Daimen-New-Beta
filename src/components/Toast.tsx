interface ToastProps {
  message: string | null
}

export function Toast({ message }: ToastProps) {
  if (!message) return null
  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="animate-toast-in fixed bottom-5 left-5 z-[1100] rounded-full bg-yellow-sun text-blue-deep px-5 py-3 text-sm font-display font-bold ink-border ink-shadow-sm"
    >
      {message}
    </div>
  )
}
