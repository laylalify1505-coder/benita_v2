import { useState } from "react"
import { AppBar } from "@/components/AppBar"
import { Sidebar } from "@/components/Sidebar"

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeItem, setActiveItem] = useState("home")

  return (
    <div className="dark h-screen flex flex-col bg-[#05070d] text-[#d8e2f2]">
      <AppBar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex flex-1 min-h-0">
        <Sidebar
          open={sidebarOpen}
          activeItem={activeItem}
          onItemClick={setActiveItem}
        />

        <main className="flex-1 p-6 overflow-auto">
          <h2 className="text-lg font-semibold mb-2 capitalize">{activeItem}</h2>
          <p className="text-sm text-[#8b9cbb]">
            Welcome to the {activeItem} section. The sidebar is{" "}
            {sidebarOpen ? "open" : "closed"}.
          </p>
        </main>
      </div>
    </div>
  )
}
