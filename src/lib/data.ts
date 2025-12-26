import { Region, Role, SeniorityLevel, Currency, WorkloadOption, DurationOption } from '@/types'
import { supabase } from './supabase'

// Supabase data fetching functions
export async function fetchRegions(): Promise<Region[]> {
  try {
    const { data, error } = await supabase
      .from('regions')
      .select('*')
      .order('name')
    
    if (error) {
      console.error('Error fetching regions:', error)
      return getFallbackRegions()
    }
    
    return data.map((item, index) => ({
      id: item.id.toString(),
      name: item.name,
      multiplier: item.multiplier
    }))
  } catch (error) {
    console.error('Error fetching regions:', error)
    return getFallbackRegions()
  }
}

export async function fetchRoles(): Promise<Role[]> {
  try {
    const { data, error } = await supabase
      .from('roles')
      .select('*')
      .order('name')
    
    if (error) {
      console.error('Error fetching roles:', error)
      return getFallbackRoles()
    }
    
    return data.map((item, index) => ({
      id: item.id.toString(),
      name: item.name,
      baseRate: item.base_rate,
      category: item.category
    }))
  } catch (error) {
    console.error('Error fetching roles:', error)
    return getFallbackRoles()
  }
}

export async function fetchSeniorityLevels(): Promise<SeniorityLevel[]> {
  try {
    const { data, error } = await supabase
      .from('seniority_levels')
      .select('*')
      .order('multiplier')
    
    if (error) {
      console.error('Error fetching seniority levels:', error)
      return getFallbackSeniorityLevels()
    }
    
    return data.map((item, index) => ({
      id: item.id.toString(),
      name: item.name,
      multiplier: item.multiplier
    }))
  } catch (error) {
    console.error('Error fetching seniority levels:', error)
    return getFallbackSeniorityLevels()
  }
}

export async function fetchCurrencies(): Promise<Currency[]> {
  try {
    const { data, error } = await supabase
      .from('currencies')
      .select('*')
      .order('code')
    
    if (error) {
      console.error('Error fetching currencies:', error)
      return getFallbackCurrencies()
    }
    
    return data.map((item, index) => ({
      id: item.id.toString(),
      code: item.code,
      symbol: item.symbol,
      exchangeRate: item.exchange_rate
    }))
  } catch (error) {
    console.error('Error fetching currencies:', error)
    return getFallbackCurrencies()
  }
}

// Fallback data in case Supabase is unavailable
function getFallbackRegions(): Region[] {
  return [
    { id: '1', name: 'Euro Asia', multiplier: 1.0 },
    { id: '2', name: 'Middle East', multiplier: 1.15 },
    { id: '3', name: 'Europe', multiplier: 1.3 },
    { id: '4', name: 'North America', multiplier: 1.4 },
  ]
}

function getFallbackRoles(): Role[] {
  return [
    // Custom Resource Roles
    { id: '1', name: 'Database Developer', baseRate: 8000, category: 'custom' },
    { id: '2', name: 'Full Stack Developer', baseRate: 10000, category: 'custom' },
    { id: '3', name: 'Frontend Developer', baseRate: 9000, category: 'custom' },
    { id: '4', name: 'Backend Developer', baseRate: 9500, category: 'custom' },
    { id: '5', name: 'QA Engineer', baseRate: 7000, category: 'custom' },
    { id: '6', name: 'DevOps Engineer', baseRate: 8500, category: 'custom' },
    { id: '7', name: 'UI/UX Designer', baseRate: 7500, category: 'custom' },
    
    // SWAT Team Roles
    { id: '8', name: 'Product Owner', baseRate: 9000, category: 'swat' },
    { id: '9', name: 'Solution Architect', baseRate: 11000, category: 'swat' },
    { id: '10', name: 'Technical Lead', baseRate: 10000, category: 'swat' },
    { id: '11', name: 'Scrum Master', baseRate: 8000, category: 'swat' },
    { id: '12', name: 'Business Analyst', baseRate: 7500, category: 'swat' },
  ]
}

function getFallbackSeniorityLevels(): SeniorityLevel[] {
  return [
    { id: '1', name: 'Intermediate (1.0)', multiplier: 1.0 },
    { id: '2', name: 'Advanced (1.25)', multiplier: 1.25 },
    { id: '3', name: 'Expert (1.6)', multiplier: 1.6 },
  ]
}

function getFallbackCurrencies(): Currency[] {
  return [
    { id: '1', code: 'AED', symbol: 'د.إ', exchangeRate: 1.0 },
    { id: '2', code: 'USD', symbol: '$', exchangeRate: 0.27 },
    { id: '3', code: 'EUR', symbol: '€', exchangeRate: 0.23 },
    { id: '4', code: 'GBP', symbol: '£', exchangeRate: 0.20 },
    { id: '5', code: 'PKR', symbol: '₨', exchangeRate: 76.0 },
  ]
}

// Static data for workload and duration options (these don't need to be in database)
export const workloadOptions: WorkloadOption[] = [
  { id: '1', name: '2 days (40%)', percentage: 40 },
  { id: '2', name: '3 days (60%)', percentage: 60 },
  { id: '3', name: '4 days (80%)', percentage: 80 },
  { id: '4', name: 'Full-time (100%)', percentage: 100 },
]

export const durationOptions: DurationOption[] = [
  { id: '1', name: '1 month (0%)', discount: 0 },
  { id: '2', name: '2 months (-5%)', discount: 5 },
  { id: '3', name: '3 months (-10%)', discount: 10 },
  { id: '4', name: '4+ months (-15%)', discount: 15 },
]

// Helper functions
export async function getCustomRoles(): Promise<Role[]> {
  const roles = await fetchRoles()
  return roles.filter(role => role.category === 'custom')
}

export async function getSWATRoles(): Promise<Role[]> {
  const roles = await fetchRoles()
  return roles.filter(role => role.category === 'swat')
}

export async function getRoleById(id: string): Promise<Role | undefined> {
  const roles = await fetchRoles()
  return roles.find(role => role.id === id)
}

export async function getRegionById(id: string): Promise<Region | undefined> {
  const regions = await fetchRegions()
  return regions.find(region => region.id === id)
}

export async function getSeniorityById(id: string): Promise<SeniorityLevel | undefined> {
  const seniorityLevels = await fetchSeniorityLevels()
  return seniorityLevels.find(level => level.id === id)
}

export async function getCurrencyById(id: string): Promise<Currency | undefined> {
  const currencies = await fetchCurrencies()
  return currencies.find(currency => currency.id === id)
}

export function getWorkloadById(id: string): WorkloadOption | undefined {
  return workloadOptions.find(option => option.id === id)
}

export function getDurationById(id: string): DurationOption | undefined {
  return durationOptions.find(option => option.id === id)
} 