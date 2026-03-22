export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} QuickCalc. All calculators are for guidance only.</p>
        <p className="mt-1">Always consult a qualified financial adviser for personal advice.</p>
      </div>
    </footer>
  )
}
