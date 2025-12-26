import axios from 'axios'

interface ExchangeRate {
  [key: string]: number
}

interface CachedRates {
  rates: ExchangeRate
  timestamp: number
  expiresAt: number
}

class CurrencyService {
  private cache: CachedRates | null = null
  private readonly CACHE_DURATION = 60 * 60 * 1000 // 1 hour in milliseconds
  private readonly API_KEY = process.env.EXCHANGE_RATE_API_KEY

  async getExchangeRates(): Promise<ExchangeRate> {
    // Check if we have valid cached rates
    if (this.cache && Date.now() < this.cache.expiresAt) {
      console.log('Using cached exchange rates')
      return this.cache.rates
    }

    try {
      console.log('Fetching live exchange rates...')
                    const response = await axios.get(
                `https://v6.exchangerate-api.com/v6/${this.API_KEY}/latest/AED`,
                {
                  timeout: 10000, // 10 second timeout
                }
              )

      if (response.data && response.data.conversion_rates) {
        const rates = response.data.conversion_rates
        this.cache = {
          rates,
          timestamp: Date.now(),
          expiresAt: Date.now() + this.CACHE_DURATION,
        }
        console.log('Live exchange rates fetched successfully')
        return rates
      } else {
        throw new Error('Invalid response format')
      }
    } catch (error) {
      console.error('Failed to fetch live rates:', error)
      
      // Return fallback rates if API fails
      return this.getFallbackRates()
    }
  }

            private getFallbackRates(): ExchangeRate {
            console.log('Using fallback exchange rates')
            return {
              AED: 1.0,
              USD: 0.27,
              EUR: 0.23,
              GBP: 0.20,
              PKR: 76.0,
            }
          }

            async convertCurrency(amount: number, fromCurrency: string, toCurrency: string): Promise<number> {
            const rates = await this.getExchangeRates()
            
            // Convert to AED first (base currency)
            const aedAmount = amount / (rates[fromCurrency] || 1)
            
            // Convert from AED to target currency
            return aedAmount * (rates[toCurrency] || 1)
          }

  getCurrencySymbol(currencyCode: string): string {
    const symbols: { [key: string]: string } = {
      USD: '$',
      EUR: '€',
      GBP: '£',
      AED: 'د.إ',
      PKR: '₨',
    }
    return symbols[currencyCode] || currencyCode
  }

  formatCurrency(amount: number, currencyCode: string): string {
    const symbol = this.getCurrencySymbol(currencyCode)
    return `${symbol}${amount.toLocaleString()}`
  }
}

export const currencyService = new CurrencyService() 