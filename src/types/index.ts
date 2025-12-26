export interface Region {
  id: string
  name: string
  multiplier: number
}

export interface Role {
  id: string
  name: string
  baseRate: number
  category: 'custom' | 'swat'
}

export interface SeniorityLevel {
  id: string
  name: string
  multiplier: number
}

export interface Currency {
  id: string
  code: string
  symbol: string
  exchangeRate: number
}

export interface WorkloadOption {
  id: string
  name: string
  percentage: number
}

export interface DurationOption {
  id: string
  name: string
  discount: number
}

export interface CustomResourceForm {
  region: string
  role: string
  seniority: string
  currency: string
}

export interface SWATForm {
  role: string
  region: string
  seniority: string
  workload: string
  duration: string
  currency: string
}

export interface CalculationResult {
  baseRate: number
  regionalMultiplier: number
  seniorityMultiplier: number
  finalRate: number
  currency: string
  breakdown: {
    base: number
    regional: number
    seniority: number
    workload?: number
    duration?: number
    swatDiscount?: number
  }
}

export interface EmailQuoteData {
  name: string
  email: string
  company: string
  message?: string
  calculationData: {
    type: 'custom' | 'swat'
    form: CustomResourceForm | SWATForm
    result: CalculationResult
  }
}

export interface PDFData {
  calculationData: {
    type: 'custom' | 'swat'
    form: CustomResourceForm | SWATForm
    result: CalculationResult
  }
  timestamp: string
} 