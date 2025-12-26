'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { calculateCustomResourceRate, formatCurrency, convertCurrency } from '@/lib/utils'
import { getCustomRoles, getRegionById, getRoleById, getSeniorityById, getCurrencyById, fetchRegions, fetchSeniorityLevels, fetchCurrencies } from '@/lib/data'
import { CustomResourceForm, CalculationResult, Region, Role, SeniorityLevel, Currency } from '@/types'
import { Calculator, DollarSign, TrendingUp, Mail, Download, Loader2 } from 'lucide-react'

export default function CustomResourceCalculator() {
  const [form, setForm] = useState<CustomResourceForm>({
    region: '',
    role: '',
    seniority: '',
    currency: '1', // Default to AED
  })

  const [result, setResult] = useState<CalculationResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isDataLoading, setIsDataLoading] = useState(true)
  
  // Data states
  const [regions, setRegions] = useState<Region[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  const [seniorityLevels, setSeniorityLevels] = useState<SeniorityLevel[]>([])
  const [currencies, setCurrencies] = useState<Currency[]>([])

  // Load data on component mount
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setIsDataLoading(true)
    try {
      const [regionsData, rolesData, seniorityData, currenciesData] = await Promise.all([
        fetchRegions(),
        getCustomRoles(),
        fetchSeniorityLevels(),
        fetchCurrencies()
      ])
      
      setRegions(regionsData)
      setRoles(rolesData)
      setSeniorityLevels(seniorityData)
      setCurrencies(currenciesData)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setIsDataLoading(false)
    }
  }

  useEffect(() => {
    if (form.region && form.role && form.seniority) {
      calculateRate()
    }
  }, [form])

  const calculateRate = async () => {
    const role = await getRoleById(form.role)
    const region = await getRegionById(form.region)
    const seniority = await getSeniorityById(form.seniority)
    const currency = await getCurrencyById(form.currency)

    if (role && region && seniority && currency) {
      const baseRate = role.baseRate
      const regionalMultiplier = region.multiplier
      const seniorityMultiplier = seniority.multiplier

      const finalRate = calculateCustomResourceRate(
        baseRate,
        regionalMultiplier,
        seniorityMultiplier
      )

      // Use live currency conversion
      const convertedRate = await convertCurrency(finalRate, 'AED', currency.code)

      setResult({
        baseRate,
        regionalMultiplier,
        seniorityMultiplier,
        finalRate: convertedRate,
        currency: currency.code,
        breakdown: {
          base: baseRate,
          regional: regionalMultiplier,
          seniority: seniorityMultiplier,
        }
      })
    }
  }

  const handleFormChange = (field: keyof CustomResourceForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleEmailQuote = async () => {
    if (!result) return
    
    setIsLoading(true)
    try {
      const response = await fetch('/api/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'Test User',
          email: 'numandev304@gmail.com',
          company: 'Test Company',
          message: 'Please send me a quote for this calculation.',
          calculationData: {
            type: 'custom',
            form,
            result
          }
        }),
      })

      if (response.ok) {
        alert('Email quote sent successfully!')
      } else {
        const errorData = await response.json()
        alert(`Failed to send email quote: ${errorData.error}`)
      }
    } catch (error) {
      console.error('Email error:', error)
      alert('Failed to send email quote.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePDFExport = async () => {
    if (!result) return
    
    setIsLoading(true)
    try {
      const response = await fetch('/api/pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          calculationData: {
            type: 'custom',
            form,
            result
          },
          timestamp: Date.now()
        }),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'rate-card-quote.html'
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      } else {
        alert('Failed to generate PDF.')
      }
    } catch (error) {
      console.error('PDF error:', error)
      alert('Failed to generate PDF.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isDataLoading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Custom Resource Calculator
          </CardTitle>
          <CardDescription>
            Calculate rates for custom resources based on region, role, and seniority
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-8">
          <div className="flex items-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Loading calculator data...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          Custom Resource Calculator
        </CardTitle>
        <CardDescription>
          Calculate rates for custom resources based on region, role, and seniority
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Region</label>
            <Select value={form.region} onValueChange={(value) => handleFormChange('region', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select region" />
              </SelectTrigger>
              <SelectContent>
                {regions.map((region) => (
                  <SelectItem key={region.id} value={region.id}>
                    {region.name} ({region.multiplier}x)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Role</label>
            <Select value={form.role} onValueChange={(value) => handleFormChange('role', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.id} value={role.id}>
                    {role.name} (د.إ{role.baseRate.toLocaleString()})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Seniority Level</label>
            <Select value={form.seniority} onValueChange={(value) => handleFormChange('seniority', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select seniority" />
              </SelectTrigger>
              <SelectContent>
                {seniorityLevels.map((level) => (
                  <SelectItem key={level.id} value={level.id}>
                    {level.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Currency</label>
            <Select value={form.currency} onValueChange={(value) => handleFormChange('currency', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                {currencies.map((currency) => (
                  <SelectItem key={currency.id} value={currency.id}>
                    {currency.code} ({currency.symbol})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Final Monthly Rate</p>
                  <p className="text-3xl font-bold">
                    {formatCurrency(result.finalRate, result.currency)}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 opacity-80" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium">Base Rate</span>
                </div>
                <p className="text-lg font-semibold">د.إ{result.breakdown.base.toLocaleString()}</p>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium">Regional Multiplier</span>
                </div>
                <p className="text-lg font-semibold">{result.breakdown.regional}x</p>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium">Seniority Multiplier</span>
                </div>
                <p className="text-lg font-semibold">{result.breakdown.seniority}x</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button 
                onClick={handleEmailQuote} 
                disabled={isLoading}
                className="flex-1"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4 mr-2" />
                    Email Quote
                  </>
                )}
              </Button>
              <Button 
                onClick={handlePDFExport} 
                disabled={isLoading}
                variant="outline"
                className="flex-1"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Export PDF
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
} 