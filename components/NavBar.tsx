export default function NavBar() {
  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <a href="/" className="text-xl font-bold text-emerald-600">⚡ QuickCalc</a>
        <div className="hidden sm:flex gap-6 text-sm text-gray-600">
          <a href="/calculators/take-home-pay" className="hover:text-emerald-600">Take-Home Pay</a>
          <a href="/calculators/mortgage" className="hover:text-emerald-600">Mortgage</a>
          <a href="/calculators/stamp-duty" className="hover:text-emerald-600">Stamp Duty</a>
        </div>
      </div>
    </nav>
  )
}
