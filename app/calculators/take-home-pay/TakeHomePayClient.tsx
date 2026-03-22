'use client'
import { useState } from 'react'
import CalculatorLayout from '@/components/CalculatorLayout'

function calcTakeHome(salary: number, pensionPct: number) {
  const personalAllowance = 12570
  const basicRateLimit = 50270
  const higherRateLimit = 125140

  const adjustedAllowance =
    salary > 100000
      ? Math.max(0, personalAllowance - Math.floor((salary - 100000) / 2))
      : personalAllowance

  const pensionContrib = (pensionPct / 100) * salary
  const taxableSalary = Math.max(0, salary - pensionContrib)

  let incomeTax = 0
  if (taxableSalary > adjustedAllowance) {
    const basic = Math.min(taxableSalary - adjustedAllowance, basicRateLimit - adjustedAllowance)
    incomeTax += Math.max(0, basic) * 0.2
    if (taxableSalary > basicRateLimit) {
      const higher = Math.min(taxableSalary - basicRateLimit, higherRateLimit - basicRateLimit)
      incomeTax += Math.max(0, higher) * 0.4
    }
    if (taxableSalary > higherRateLimit) {
      incomeTax += (taxableSalary - higherRateLimit) * 0.45
    }
  }

  let ni = 0
  if (salary > 12570) {
    ni += Math.min(salary - 12570, 50270 - 12570) * 0.08
    if (salary > 50270) ni += (salary - 50270) * 0.02
  }

  const takeHome = salary - incomeTax - ni - pensionContrib

  return {
    grossSalary: salary,
    incomeTax: Math.round(incomeTax),
    ni: Math.round(ni),
    pensionContrib: Math.round(pensionContrib),
    takeHome: Math.round(takeHome),
    monthly: Math.round(takeHome / 12),
    weekly: Math.round(takeHome / 52),
  }
}

const fmt = (n: number) => `£${n.toLocaleString('en-GB')}`

export default function TakeHomePayClient() {
  const [salary, setSalary] = useState('')
  const [pension, setPension] = useState('0')
  const [result, setResult] = useState<ReturnType<typeof calcTakeHome> | null>(null)

  function calculate() {
    const sal = parseFloat(salary.replace(/,/g, ''))
    const pen = parseFloat(pension) || 0
    if (!sal || sal <= 0) return
    setResult(calcTakeHome(sal, pen))
  }

  return (
    <CalculatorLayout
      title="UK Take-Home Pay Calculator 2024/25"
      description="Find out your net salary after income tax and National Insurance. Updated for the 2024/25 tax year."
      explainer={
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">How is take-home pay calculated?</h2>
          <p>Your take-home pay is your gross salary minus Income Tax, National Insurance, and any pension contributions. For 2024/25, the personal allowance is £12,570. Income above this is taxed at 20% (basic), 40% (higher, above £50,270), and 45% (additional, above £125,140).</p>
          <p className="mt-2">National Insurance is charged at 8% on earnings between £12,570 and £50,270, and 2% above that.</p>
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Annual Gross Salary (£)</label>
          <input
            type="number"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="e.g. 35000"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Pension Contribution (%)</label>
          <input
            type="number"
            value={pension}
            onChange={(e) => setPension(e.target.value)}
            placeholder="e.g. 5"
            min="0"
            max="100"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <button
          onClick={calculate}
          className="w-full bg-emerald-600 text-white font-semibold py-3 rounded-lg hover:bg-emerald-700 transition-colors"
        >
          Calculate
        </button>
      </div>

      {result && (
        <div className="mt-6 space-y-3">
          <div className="bg-emerald-50 rounded-xl p-4 text-center">
            <p className="text-sm text-emerald-700 font-medium">Annual Take-Home Pay</p>
            <p className="text-4xl font-bold text-emerald-600 mt-1">{fmt(result.takeHome)}</p>
            <p className="text-sm text-gray-500 mt-1">
              {fmt(result.monthly)}/month · {fmt(result.weekly)}/week
            </p>
          </div>
          <div className="divide-y divide-gray-100 rounded-xl border border-gray-100 overflow-hidden">
            {[
              { label: 'Gross Salary', value: fmt(result.grossSalary), red: false },
              { label: 'Income Tax', value: `-${fmt(result.incomeTax)}`, red: true },
              { label: 'National Insurance', value: `-${fmt(result.ni)}`, red: true },
              { label: 'Pension Contribution', value: `-${fmt(result.pensionContrib)}`, red: result.pensionContrib > 0 },
            ].map((row) => (
              <div key={row.label} className="flex justify-between px-4 py-3 bg-white text-sm">
                <span className="text-gray-600">{row.label}</span>
                <span className={row.red ? 'text-red-500 font-medium' : 'font-medium text-gray-900'}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </CalculatorLayout>
  )
}
