import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'QuickCalc — Free UK Financial Calculators',
  description: 'Free, instant UK financial calculators. No sign-up required.',
}

const calculators = [
  {
    title: 'Take-Home Pay',
    description: 'Calculate your net salary after income tax and National Insurance for 2024/25.',
    href: '/calculators/take-home-pay',
    icon: '💷',
    badge: 'Most Popular',
  },
  {
    title: 'Mortgage Repayment',
    description: 'Work out monthly mortgage payments and total interest on your loan.',
    href: '/calculators/mortgage',
    icon: '🏠',
    badge: null,
  },
  {
    title: 'Stamp Duty (SDLT)',
    description: 'Calculate stamp duty for property purchases in England. Updated for 2024.',
    href: '/calculators/stamp-duty',
    icon: '📋',
    badge: null,
  },
]

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Free UK Financial Calculators</h1>
        <p className="text-lg text-gray-500 max-w-xl mx-auto">
          Fast, accurate, free calculators for everyday UK money decisions. No sign-up needed.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {calculators.map((calc) => (
          
            key={calc.href}
            href={calc.href}
            className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md hover:border-emerald-200 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-3xl">{calc.icon}</span>
              {calc.badge && (
                <span className="text-xs bg-emerald-100 text-emerald-700 font-medium px-2 py-1 rounded-full">
                  {calc.badge}
                </span>
              )}
            </div>
            <h2 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors mb-2">
              {calc.title}
            </h2>
            <p className="text-sm text-gray-500">{calc.description}</p>
          </a>
        ))}
      </div>
    </div>
  )
}
