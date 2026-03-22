'use client'
import { useState } from 'react'
import CalculatorLayout from '@/components/CalculatorLayout'

type BuyerType = 'first-time' | 'home-mover' | 'additional'

function calcSDLT(price: number, buyerType: BuyerType) {
  const surcharge = buyerType === 'additional' ? 0.03 : 0

  let bands: Array<{ label: string; rate: number; amount: number }>

  if (buyerType === 'first-time' && price <= 625000) {
    bands = [
      { label: '0% (up to £425,000)', rate: 0, amount: 0 },
      { label: '5% (£425,001–£625,000)', rate: 0.05, amount: Math.round(Math.max(0, Math.min(price, 625000) - 425000) * 0.05) },
    ]
  } else {
    const thresholds = [
      { from: 0, to: 250000, rate: 0 + surcharge },
      { from: 250000, to: 925000, rate: 0.05 + surcharge },
      { from: 925000, to: 1500000, rate: 0.10 + surcharge },
      { from: 1500000, to: Infinity, rate: 0.12 + surcharge },
    ]
    bands = thresholds.map((t) => {
      const taxable = Math.max(0, Math.min(price, t.to === Infinity ? price : t.to) - t.from)
      return {
        label: `${(t.rate * 100).toFixed(0)}% on £${t.from.toLocaleString()}${t.to === Infinity ? '+' : '–£' + t.to.toLocaleString()}`,
        rate: t.rate,
        amount: Math.round(taxable * t.rate),
      }
    })
  }

  const tax = bands.reduce((sum, b) => sum + b.amount, 0)
  return { tax, bands: bands.filter((b) => b.amount > 0), effectiveRate: price > 0 ? ((tax / price) * 100).toFixed(2) : '0' }
}

const fmt = (n: number) => `£${n.toLocaleString('en-GB')}`

export default function StampDutyClient() {
  const [price, setPrice] = useState('')
  const [buyerType, setBuyerType] = useState<BuyerType>('first-time')
  const [result, setResult] = useState<ReturnType<typeof calcSDLT> | null>(null)

  function calculate() {
    const p = parseFloat(price.replace(/,/g, ''))
    if (!p || p <= 0) return
    setResult(calcSDLT(p, buyerType))
  }

  return (
    <CalculatorLayout
      title="Stamp Duty Calculator (SDLT) 2024"
      description="Calculate how much stamp duty land tax you'll pay on your property purchase in England."
      explainer={
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">How is stamp duty calculated?</h2>
          <p>SDLT is charged in bands — you pay a different rate on each portion of the price, not a flat rate on the whole amount. First-time buyers pay 0% on the first £425,000 (for purchases up to £625,000).</p>
          <p className="mt-2">Additional property purchases (buy-to-let, second homes) attract a 3% surcharge on all bands.</p>
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Property Price (£)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g. 300000"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Buyer Type</label>
          <div className="flex flex-col gap-2">
            {[
              { value: 'first-time', label: 'First-Time Buyer' },
              { value: 'home-mover', label: 'Home Mover' },
              { value: 'additional', label: 'Additional Property (Buy-to-Let / Second Home)' },
            ].map((opt) => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="buyerType"
                  value={opt.value}
                  checked={buyerType === opt.value}
                  onChange={() => setBuyerType(opt.value as BuyerType)}
                  className="accent-emerald-600"
                />
                <span className="text-sm text-gray-700">{opt.label}</span>
              </label>
            ))}
          </div>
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
            <p className="text-sm text-emerald-700 font-medium">Stamp Duty to Pay</p>
            <p className="text-4xl font-bold text-emerald-600 mt-1">{fmt(result.tax)}</p>
            <p className="text-sm text-gray-500 mt-1">Effective rate: {result.effectiveRate}%</p>
          </div>
          {result.bands.length > 0 && (
            <div className="divide-y divide-gray-100 rounded-xl border border-gray-100 overflow-hidden">
              {result.bands.map((band, i) => (
                <div key={i} className="flex justify-between px-4 py-3 bg-white text-sm">
                  <span className="text-gray-600">{band.label}</span>
                  <span className="font-medium text-gray-900">{fmt(band.amount)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </CalculatorLayout>
  )
}
