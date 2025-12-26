'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import CustomResourceCalculator from '@/components/CustomResourceCalculator'
import SWATCalculator from '@/components/SWATCalculator'
import { Mail, Download, Calculator, Shield } from 'lucide-react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('custom')

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Rate Card Calculator
              </h1>
              <p className="text-muted-foreground mt-2">
                Professional rate calculation for custom resources and SWAT teams
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Calculator className="h-8 w-8 text-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Calculator Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex justify-center">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="custom" className="flex items-center gap-2">
                  <Calculator className="h-4 w-4" />
                  Custom Resource
                </TabsTrigger>
                <TabsTrigger value="swat" className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  SWAT Team
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="custom" className="space-y-6">
              <CustomResourceCalculator />
            </TabsContent>

            <TabsContent value="swat" className="space-y-6">
              <SWATCalculator />
            </TabsContent>
          </Tabs>

          {/* Features Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Real-time Calculation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Get instant rate calculations as you adjust parameters. All calculations update in real-time.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Email Quotes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Send professional rate quotes directly to your email with detailed breakdowns.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  PDF Export
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Generate and download PDF quotes for your records or client presentations.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* Business Rules */}
          <div className="mt-12">
            <Card>
              <CardHeader>
                <CardTitle>Business Rules & Formulas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-2">Custom Resource Formula</h3>
                    <p className="text-sm text-muted-foreground">
                      Final Rate = Base Rate × Regional Multiplier × Seniority Multiplier
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">SWAT Team Formula</h3>
                    <p className="text-sm text-muted-foreground">
                      Final Rate = ((Base × Regional × Seniority) × Workload%) × Duration Discount × 0.8
                    </p>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-2">Key Features</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Multi-currency support (USD, EUR, GBP, AED, PKR)</li>
                    <li>• Real-time calculation updates</li>
                    <li>• Professional PDF export</li>
                    <li>• Email quote functionality</li>
                    <li>• Mobile-responsive design</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
} 