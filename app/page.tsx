'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import TokenStats from '@/components/TokenStats'
import MemeButton from '@/components/MemeButton'

const CONTRACT_ADDRESS = '8R5rAQ8quyVhifUyy9QBMLh3c3RGagi8nSqS4svNpump'

export default function Home() {
  const [tokenData, setTokenData] = useState<{
    marketCap: number | null
    price: number | null
  }>({
    marketCap: null,
    price: null,
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTokenData = async () => {
      try {
        const response = await fetch('/api/token-data')
        const data = await response.json()
        setTokenData({
          marketCap: data.marketCap,
          price: data.price,
        })
        setLoading(false)
      } catch (error) {
        console.error('Error fetching token data:', error)
        setLoading(false)
      }
    }

    fetchTokenData()
    const interval = setInterval(fetchTokenData, 30000) // 每30秒更新一次

    return () => clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* 背景装饰元素 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl animate-bounce-slow">🚀</div>
        <div className="absolute top-20 right-20 text-5xl animate-pulse-slow">💎</div>
        <div className="absolute bottom-20 left-20 text-4xl animate-spin-slow">🌙</div>
        <div className="absolute bottom-10 right-10 text-5xl animate-wiggle">🔥</div>
      </div>

      <div className="relative z-10 max-w-4xl w-full">
        {/* 主标题 */}
        <div className="text-center mb-8">
          <h1 className="meme-text text-6xl md:text-8xl lg:text-9xl mb-4 glitch rainbow-text">
            $NPC
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg animate-pulse">
            THE ULTIMATE MEME TOKEN
          </p>
          <p className="text-lg md:text-xl text-white mt-2 drop-shadow-md">
            When NPCs Unite, Magic Happens! 🎮
          </p>
          <div className="mt-4 inline-block bg-purple-600/80 backdrop-blur-sm px-4 py-2 rounded-lg border-2 border-purple-400">
            <p className="text-white font-bold text-sm md:text-base">
              🎯 Launched on Pump.fun
            </p>
          </div>
        </div>

        {/* 主图 */}
        <div className="flex justify-center mb-8 animate-float">
          <div className="relative w-full max-w-md md:max-w-lg">
            <div className="absolute inset-0 bg-yellow-400 rounded-lg transform rotate-3 blur-sm opacity-50"></div>
            <div className="relative bg-white p-4 rounded-lg shadow-2xl transform -rotate-1 hover:rotate-0 transition-transform duration-300">
              <Image
                src="/assets/image-fe24dafa-0701-4eff-b417-369d36488725.png"
                alt="$NPC Meme"
                width={600}
                height={800}
                className="w-full h-auto rounded-lg"
                priority
              />
            </div>
          </div>
        </div>

        {/* Token统计信息 */}
        <TokenStats 
          marketCap={tokenData.marketCap}
          price={tokenData.price}
          loading={loading}
        />

        {/* 合约地址 */}
        <div className="bg-black/80 backdrop-blur-sm rounded-xl p-6 mb-6 border-4 border-yellow-400 shadow-lg">
          <p className="text-yellow-400 font-bold text-sm mb-2 text-center">CONTRACT ADDRESS</p>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <code className="text-white text-xs md:text-sm break-all font-mono bg-gray-900 px-4 py-2 rounded">
              {CONTRACT_ADDRESS}
            </code>
            <MemeButton
              onClick={() => {
                navigator.clipboard.writeText(CONTRACT_ADDRESS)
                alert('Contract address copied! 📋')
              }}
            >
              Copy
            </MemeButton>
          </div>
        </div>

        {/* CTA按钮 */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-4">
          <MemeButton
            onClick={() => window.open(`https://pump.fun/${CONTRACT_ADDRESS}`, '_blank')}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 text-xl font-bold"
          >
            Buy on Pump.fun 🚀
          </MemeButton>
          <MemeButton
            onClick={() => window.open(`https://pump.fun/${CONTRACT_ADDRESS}`, '_blank')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-xl font-bold"
          >
            View on Pump.fun 💎
          </MemeButton>
        </div>

        {/* 其他链接 */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-4">
          <MemeButton
            onClick={() => window.open(`https://solscan.io/token/${CONTRACT_ADDRESS}`, '_blank')}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 text-lg font-bold"
          >
            Solscan 🔍
          </MemeButton>
          <MemeButton
            onClick={() => window.open(`https://jup.ag/swap/SOL-${CONTRACT_ADDRESS}`, '_blank')}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 text-lg font-bold"
          >
            Jupiter Swap 🔄
          </MemeButton>
        </div>

        {/* 社群链接 */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-6">
          <MemeButton
            onClick={() => window.open('https://x.com/i/communities/2017223713301922015', '_blank')}
            className="bg-black hover:bg-gray-800 text-white px-8 py-4 text-xl font-bold border-4 border-white"
          >
            Join Community 🐦
          </MemeButton>
        </div>
      </div>
    </main>
  )
}
