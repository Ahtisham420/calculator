import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string): string {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
  return formatter.format(amount)
}

export async function convertCurrency(amount: number, fromCurrency: string, toCurrency: string): Promise<number> {
  try {
    const response = await fetch(`/api/currency?from=${fromCurrency}&to=${toCurrency}&amount=${amount}`)
    if (response.ok) {
      const data = await response.json()
      return data.data.convertedAmount
    }
  } catch (error) {
    console.error('Currency conversion failed:', error)
  }
  
  // Fallback to static rates (AED as base currency)
  const fallbackRates: { [key: string]: number } = {
    AED: 1.0,
    USD: 0.27,
    EUR: 0.23,
    GBP: 0.20,
    PKR: 76.0,
  }
  
  const aedAmount = amount / (fallbackRates[fromCurrency] || 1)
  return aedAmount * (fallbackRates[toCurrency] || 1)
}

export function calculateCustomResourceRate(
  baseRate: number,
  regionalMultiplier: number,
  seniorityMultiplier: number
): number {
  return baseRate * regionalMultiplier * seniorityMultiplier
}

export function calculateSWATRate(
  baseRate: number,
  regionalMultiplier: number,
  seniorityMultiplier: number,
  workloadPercentage: number,
  durationDiscount: number,
  swatDiscount: number = 0.8
): number {
  const baseCalculation = baseRate * regionalMultiplier * seniorityMultiplier
  const withWorkload = baseCalculation * (workloadPercentage / 100)
  const withDuration = withWorkload * (1 - durationDiscount / 100)
  return withDuration * swatDiscount
} 