import { NextResponse } from 'next/server'
import { Connection, PublicKey } from '@solana/web3.js'

const CONTRACT_ADDRESS = '8R5rAQ8quyVhifUyy9QBMLh3c3RGagi8nSqS4svNpump'
const SOLANA_RPC = process.env.SOLANA_RPC || 'https://api.mainnet-beta.solana.com'

interface TokenData {
  marketCap: number | null
  holders: number | null
  price: number | null
}

const fetchFromBirdeye = async (): Promise<TokenData | null> => {
  try {
    const birdeyeUrl = `https://public-api.birdeye.so/defi/token_overview?address=${CONTRACT_ADDRESS}`
    const response = await fetch(birdeyeUrl, {
      headers: {
        'X-API-KEY': process.env.BIRDEYE_API_KEY || '',
      },
      next: { revalidate: 30 },
    })

    if (response.ok) {
      const data = await response.json()
      if (data.data) {
        return {
          marketCap: data.data.marketCap || null,
          price: data.data.price || null,
          holders: data.data.holder || null,
        }
      }
    }
  } catch (error) {
    console.error('Birdeye API error:', error)
  }
  return null
}

const fetchFromJupiter = async (): Promise<TokenData | null> => {
  try {
    const jupiterUrl = `https://price.jup.ag/v4/price?ids=${CONTRACT_ADDRESS}`
    const response = await fetch(jupiterUrl, {
      next: { revalidate: 30 },
    })

    if (response.ok) {
      const data = await response.json()
      if (data.data && data.data[CONTRACT_ADDRESS]) {
        const tokenInfo = data.data[CONTRACT_ADDRESS]
        return {
          price: tokenInfo.price || null,
          marketCap: null,
          holders: null,
        }
      }
    }
  } catch (error) {
    console.error('Jupiter API error:', error)
  }
  return null
}

const fetchPriceFromDexScreener = async (): Promise<TokenData | null> => {
  try {
    const dexScreenerUrl = `https://api.dexscreener.com/latest/dex/tokens/${CONTRACT_ADDRESS}`
    const response = await fetch(dexScreenerUrl, {
      next: { revalidate: 30 },
    })

    if (response.ok) {
      const data = await response.json()
      if (data.pairs && data.pairs.length > 0) {
        // 优先找到Pump.fun的交易对
        const pumpPair = data.pairs.find((pair: any) => 
          pair.dexId === 'pump' || pair.url?.includes('pump.fun')
        )
        if (pumpPair) {
          return {
            price: parseFloat(pumpPair.priceUsd) || null,
            marketCap: pumpPair.fdv ? parseFloat(pumpPair.fdv) : null,
            holders: null,
          }
        }
        // 找到Solana链上的交易对
        const solanaPair = data.pairs.find((pair: any) => pair.chainId === 'solana')
        if (solanaPair) {
          return {
            price: parseFloat(solanaPair.priceUsd) || null,
            marketCap: solanaPair.fdv ? parseFloat(solanaPair.fdv) : null,
            holders: null,
          }
        }
        // 如果没有找到Solana的，使用第一个
        const firstPair = data.pairs[0]
        return {
          price: parseFloat(firstPair.priceUsd) || null,
          marketCap: firstPair.fdv ? parseFloat(firstPair.fdv) : null,
          holders: null,
        }
      }
    }
  } catch (error) {
    console.error('DexScreener API error:', error)
  }
  return null
}

const fetchFromPumpFun = async (): Promise<TokenData | null> => {
  try {
    // Pump.fun API endpoint (if available)
    // Note: Pump.fun may not have a public API, so this is a placeholder
    // We'll use DexScreener which tracks Pump.fun tokens
    const pumpFunUrl = `https://frontend-api.pump.fun/coins/${CONTRACT_ADDRESS}`
    const response = await fetch(pumpFunUrl, {
      next: { revalidate: 30 },
    })

    if (response.ok) {
      const data = await response.json()
      if (data) {
        return {
          price: data.usd_market_cap && data.total_supply 
            ? data.usd_market_cap / data.total_supply 
            : null,
          marketCap: data.usd_market_cap || null,
          holders: data.holders || null,
        }
      }
    }
  } catch (error) {
    // Pump.fun API may not be available, silently fail
    console.log('Pump.fun API not available, using other sources')
  }
  return null
}

const fetchHoldersFromSolana = async (): Promise<number | null> => {
  try {
    const connection = new Connection(SOLANA_RPC, 'confirmed')
    const tokenMint = new PublicKey(CONTRACT_ADDRESS)
    
    // 使用getProgramAccounts获取所有token账户
    const tokenAccounts = await connection.getParsedProgramAccounts(
      new PublicKey('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'),
      {
        filters: [
          {
            dataSize: 165,
          },
          {
            memcmp: {
              offset: 0,
              bytes: tokenMint.toBase58(),
            },
          },
        ],
      }
    )
    
    // 过滤掉余额为0的账户
    const holdersWithBalance = tokenAccounts.filter((account) => {
      const parsedInfo = account.account.data as any
      return parsedInfo.parsed?.info?.tokenAmount?.uiAmount > 0
    })
    
    return holdersWithBalance.length
  } catch (error) {
    console.error('Error fetching holders from Solana:', error)
    return null
  }
}

export async function GET() {
  try {
    let marketCap: number | null = null
    let price: number | null = null
    let holders: number | null = null

    // 优先尝试从Pump.fun获取数据（如果是Pump.fun token）
    const pumpFunData = await fetchFromPumpFun()
    if (pumpFunData) {
      marketCap = pumpFunData.marketCap ?? marketCap
      price = pumpFunData.price ?? price
      holders = pumpFunData.holders ?? holders
    }

    // 尝试从Birdeye获取数据
    const birdeyeData = await fetchFromBirdeye()
    if (birdeyeData) {
      marketCap = birdeyeData.marketCap ?? marketCap
      price = birdeyeData.price ?? price
      holders = birdeyeData.holders ?? holders
    }

    // 如果价格还没有，尝试从Jupiter获取
    if (price === null) {
      const jupiterData = await fetchFromJupiter()
      if (jupiterData && jupiterData.price) {
        price = jupiterData.price
        // 如果Jupiter有市值数据，也更新
        if (jupiterData.marketCap) {
          marketCap = jupiterData.marketCap
        }
      }
    }

    // 如果价格和市值还没有，尝试从DexScreener获取
    if (price === null || marketCap === null) {
      const dexScreenerData = await fetchPriceFromDexScreener()
      if (dexScreenerData) {
        price = dexScreenerData.price ?? price
        marketCap = dexScreenerData.marketCap ?? marketCap
      }
    }

    // 如果holders还没有，从Solana RPC获取
    if (holders === null) {
      holders = await fetchHoldersFromSolana()
    }

    // 如果所有数据都获取失败，返回0值以便网站可以显示
    return NextResponse.json({
      marketCap: marketCap ?? 0,
      holders: holders ?? 0,
      price: price ?? 0,
    })
  } catch (error) {
    console.error('Error fetching token data:', error)
    return NextResponse.json(
      {
        error: 'Failed to fetch token data',
        marketCap: 0,
        holders: 0,
        price: 0,
      },
      { status: 500 }
    )
  }
}
