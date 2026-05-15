import { cn } from "@/lib/utils"

interface AppBarProps {
  sidebarOpen: boolean
  onToggleSidebar: () => void
}

export function AppBar({ sidebarOpen, onToggleSidebar }: AppBarProps) {
  return (
    <header
      className="h-14 flex items-center justify-between px-5 border-b shrink-0"
      style={{
        background: "var(--color-appbar)",
        borderColor: "var(--color-appbar-border)",
      }}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-white/5 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {sidebarOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
        <h1 className="text-sm font-semibold tracking-tight text-[#d8e2f2]">Dashboard</h1>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-[#536280] font-mono">v1.0</span>
        <div className="w-8 h-8 rounded-full bg-[#0f1a30] border border-[#1a2540] flex items-center justify-center text-xs text-[#8b9cbb]">
          U
        </div>
      </div>
    </header>
  )
}
