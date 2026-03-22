'use client'
// Swap the divs below with real AdSense units once approved
export default function AdUnit({ slot }: { slot: 'sidebar' | 'leaderboard' }) {
  if (slot === 'sidebar') {
    return (
      <div
        className="w-full bg-gray-100 border border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-xs"
        style={{ minHeight: 250 }}
      >
        Ad — Sidebar
      </div>
    )
  }
  return (
    <div className="w-full bg-gray-100 border border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-xs h-20">
      Ad — Leaderboard
    </div>
  )
}
