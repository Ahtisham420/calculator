import { NextRequest, NextResponse } from 'next/server'
import { currencyService } from '@/lib/currency'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const fromCurrency = searchParams.get('from')
    const toCurrency = searchParams.get('to')
    const amount = searchParams.get('amount')

    if (!fromCurrency || !toCurrency || !amount) {
      return NextResponse.json(
        { error: 'Missing required parameters: from, to, amount' },
        { status: 400 }
      )
    }

    const numericAmount = parseFloat(amount)
    if (isNaN(numericAmount)) {
      return NextResponse.json(
        { error: 'Invalid amount parameter' },
        { status: 400 }
      )
    }

    const convertedAmount = await currencyService.convertCurrency(
      numericAmount,
      fromCurrency,
      toCurrency
    )

    const rates = await currencyService.getExchangeRates()
    const exchangeRate = rates[toCurrency] / rates[fromCurrency]

    return NextResponse.json({
      success: true,
      data: {
        originalAmount: numericAmount,
        originalCurrency: fromCurrency,
        convertedAmount: convertedAmount,
        targetCurrency: toCurrency,
        exchangeRate: exchangeRate,
        timestamp: new Date().toISOString(),
      }
    })
  } catch (error) {
    console.error('Currency conversion error:', error)
    return NextResponse.json(
      { error: 'Failed to convert currency' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fromCurrency, toCurrency, amount } = body

    if (!fromCurrency || !toCurrency || amount === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: fromCurrency, toCurrency, amount' },
        { status: 400 }
      )
    }

    const numericAmount = parseFloat(amount)
    if (isNaN(numericAmount)) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      )
    }

    const convertedAmount = await currencyService.convertCurrency(
      numericAmount,
      fromCurrency,
      toCurrency
    )

    const rates = await currencyService.getExchangeRates()
    const exchangeRate = rates[toCurrency] / rates[fromCurrency]

    return NextResponse.json({
      success: true,
      data: {
        originalAmount: numericAmount,
        originalCurrency: fromCurrency,
        convertedAmount: convertedAmount,
        targetCurrency: toCurrency,
        exchangeRate: exchangeRate,
        timestamp: new Date().toISOString(),
      }
    })
  } catch (error) {
    console.error('Currency conversion error:', error)
    return NextResponse.json(
      { error: 'Failed to convert currency' },
      { status: 500 }
    )
  }
} 