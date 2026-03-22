import AdUnit from './AdUnit'

interface Props {
  title: string
  description: string
  children: React.ReactNode
  explainer: React.ReactNode
}

export default function CalculatorLayout({ title, description, children, explainer }: Props) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
      <p className="text-gray-500 mb-8">{description}</p>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            {children}
          </div>
          <div className="mt-6">
            <AdUnit slot="leaderboard" />
          </div>
          <div className="mt-8 text-sm text-gray-600 space-y-2">
            {explainer}
          </div>
        </div>
        <div className="w-full lg:w-64 flex-shrink-0">
          <AdUnit slot="sidebar" />
        </div>
      </div>
    </div>
  )
}
