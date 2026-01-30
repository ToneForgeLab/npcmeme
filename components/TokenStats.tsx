'use client'

import { useEffect, useState } from 'react'

interface TokenStatsProps {
  marketCap: number | null
  price: number | null
  loading: boolean
}

const TokenStats = ({ marketCap, price, loading }: TokenStatsProps) => {
  const [animatedMarketCap, setAnimatedMarketCap] = useState(0)

  useEffect(() => {
    if (marketCap !== null) {
      animateValue(setAnimatedMarketCap, 0, marketCap, 1000)
    }
  }, [marketCap])

  const animateValue = (
    setter: (value: number) => void,
    start: number,
    end: number,
    duration: number
  ) => {
    const startTime = Date.now()
    const animate = () => {
      const now = Date.now()
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const current = start + (end - start) * progress
      setter(current)
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    animate()
  }

  const formatNumber = (num: number | null): string => {
    if (num === null) return '--'
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`
    return `$${num.toFixed(2)}`
  }

  const formatPrice = (num: number | null): string => {
    if (num === null) return '--'
    if (num < 0.000001) return `$${num.toExponential(2)}`
    return `$${num.toFixed(8)}`
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 max-w-2xl mx-auto">
      {/* Market Cap */}
      <div className="bg-gradient-to-br from-red-500 to-pink-500 rounded-xl p-6 border-4 border-white shadow-2xl transform hover:scale-105 transition-transform">
        <div className="text-white text-center">
          <p className="text-sm md:text-base font-bold mb-2 uppercase tracking-wider">
            Market Cap
          </p>
          {loading ? (
            <div className="text-2xl md:text-3xl font-bold animate-pulse">Loading...</div>
          ) : (
            <div className="text-2xl md:text-3xl font-bold meme-text">
              {formatNumber(animatedMarketCap)}
            </div>
          )}
        </div>
      </div>

      {/* Price */}
      <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl p-6 border-4 border-white shadow-2xl transform hover:scale-105 transition-transform">
        <div className="text-white text-center">
          <p className="text-sm md:text-base font-bold mb-2 uppercase tracking-wider">
            Price
          </p>
          {loading ? (
            <div className="text-2xl md:text-3xl font-bold animate-pulse">Loading...</div>
          ) : (
            <div className="text-2xl md:text-3xl font-bold meme-text">
              {formatPrice(price)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TokenStats
