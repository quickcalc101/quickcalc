'use client'
import { useState } from 'react'
import CalculatorLayout from '@/components/CalculatorLayout'

function calcMortgage(price: number, deposit: number, rate: number, termYears: number) {
  const principal = price - deposit
  const monthlyRate = rate / 100 / 12
  const n = termYears * 12
  const monthly =
    monthlyRate === 0
      ? principal / n
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) /
        (Math.pow(1 + monthlyRate, n) - 1)
  const totalRepayable = monthly * n
  return {
    monthly: Math.round(monthly),
    totalRepayable: Math.round(totalRepayable),
    totalInterest: Math.round(totalRepayable - principal),
    principal,
    ltv: Math.round((principal / price) * 100),
  }
}

const fmt = (n: number) => `£${n.toLocaleString('en-GB')}`

export default function MortgageClient() {
  const [price, setPrice] = useState('')
  const [deposit, setDeposit] = useState('')
  const [rate, setRate] = useState('')
  const [term, setTerm] = useState('25')
  const [result, setResult] = useState<ReturnType<typeof calcMortgage> | null>(null)

  function calculate() {
    const p = parseFloat(price.replace(/,/g, ''))
    const d = parseFloat(deposit.replace(/,/g, ''))
    const r = parseFloat(rate)
    const t = parseInt(term)
    if (!p || !d || !r || !t || d >= p) return
    setResult(calcMortgage(p, d, r, t))
  }

  return (
    <CalculatorLayout
      title="UK Mortgage Repayment Calculator"
      description="Calculate your monthly repayments and total cost of borrowing for a UK repayment mortgage."
      explainer={
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">How are mortgage repayments calculated?</h2>
          <p>Monthly repayments use the standard amortisation formula, spreading interest across the full term. A higher deposit lowers your Loan-to-Value (LTV) ratio, which typically gives you access to better interest rates.</p>
          <p className="mt-2">This calculator assumes a repayment mortgage. Interest-only mortgages work differently — you only repay the capital at the end of the term.</p>
        </div>
      }
    >
      <div className="space-y-4">
        {[
          { label: 'Property Price (£)', value: price, set: setPrice, placeholder: '250000' },
          { label: 'Deposit (£)', value: deposit, set: setDeposit, placeholder: '50000' },
          { label: 'Annual Interest Rate (%)', value: rate, set: setRate, placeholder: '4.5' },
        ].map((f) => (
          <div key={f.label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
            <input
              type="number"
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              placeholder={f.placeholder}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        ))}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mortgage Term (years)</label>
          <select
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {[10, 15, 20, 25, 30, 35].map((y) => (
              <option key={y} value={y}>{y} years</option>
            ))}
          </select>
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
            <p className="text-sm text-emerald-700 font-medium">Monthly Repayment</p>
            <p className="text-4xl font-bold text-emerald-600 mt-1">{fmt(result.monthly)}</p>
          </div>
          <div className="divide-y divide-gray-100 rounded-xl border border-gray-100 overflow-hidden">
            {[
              { label: 'Loan Amount', value: fmt(result.principal), red: false },
              { label: 'Total Repayable', value: fmt(result.totalRepayable), red: false },
              { label: 'Total Interest', value: fmt(result.totalInterest), red: true },
              { label: 'Loan-to-Value (LTV)', value: `${result.ltv}%`, red: false },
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
