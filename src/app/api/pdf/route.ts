import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { calculationData, timestamp } = body

    const { type, form, result } = calculationData

    // Create a professional PDF-ready HTML template
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Rate Card Quote - YouPal Group</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
            
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
              background: #0f0f23;
              color: #ffffff;
              line-height: 1.6;
              padding: 40px;
            }
            
            .container {
              max-width: 800px;
              margin: 0 auto;
              background: #1a1a2e;
              border-radius: 16px;
              padding: 40px;
              box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            }
            
            .header {
              text-align: center;
              margin-bottom: 40px;
              border-bottom: 2px solid #3b82f6;
              padding-bottom: 20px;
            }
            
            .logo {
              font-size: 28px;
              font-weight: 700;
              color: #3b82f6;
              margin-bottom: 8px;
            }
            
            .subtitle {
              font-size: 16px;
              color: #94a3b8;
              font-weight: 400;
            }
            
            .quote-title {
              font-size: 24px;
              font-weight: 600;
              color: #ffffff;
              margin-bottom: 30px;
              text-align: center;
            }
            
            .section {
              margin: 30px 0;
              background: #16213e;
              border-radius: 12px;
              padding: 24px;
              border: 1px solid #334155;
            }
            
            .section-title {
              font-size: 18px;
              font-weight: 600;
              color: #3b82f6;
              margin-bottom: 16px;
              display: flex;
              align-items: center;
              gap: 8px;
            }
            
            .grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              margin-bottom: 20px;
            }
            
            .row {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 12px 0;
              border-bottom: 1px solid #334155;
            }
            
            .row:last-child {
              border-bottom: none;
            }
            
            .label {
              color: #94a3b8;
              font-weight: 500;
            }
            
            .value {
              color: #ffffff;
              font-weight: 600;
            }
            
            .calculation-type {
              background: #1e40af;
              color: #ffffff;
              padding: 8px 16px;
              border-radius: 8px;
              font-weight: 600;
              display: inline-block;
              margin-bottom: 20px;
            }
            
            .final-rate {
              background: linear-gradient(135deg, #059669, #10b981);
              color: #ffffff;
              padding: 24px;
              border-radius: 12px;
              text-align: center;
              margin: 30px 0;
            }
            
            .final-rate-value {
              font-size: 32px;
              font-weight: 700;
              margin-bottom: 8px;
            }
            
            .final-rate-label {
              font-size: 14px;
              color: #d1fae5;
            }
            
            .breakdown {
              background: #1e293b;
              border-radius: 8px;
              padding: 20px;
              margin-top: 20px;
            }
            
            .breakdown-title {
              font-size: 16px;
              font-weight: 600;
              color: #3b82f6;
              margin-bottom: 16px;
            }
            
            .breakdown-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              border-bottom: 1px solid #334155;
            }
            
            .breakdown-row:last-child {
              border-bottom: none;
            }
            
            .footer {
              text-align: center;
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px solid #334155;
              color: #64748b;
              font-size: 14px;
            }
            
            .company-info {
              margin-top: 20px;
              text-align: center;
              color: #94a3b8;
            }
            
            .contact-info {
              margin-top: 16px;
              display: flex;
              justify-content: center;
              gap: 20px;
              color: #64748b;
              font-size: 14px;
            }
            
            @media print {
              body {
                background: white;
                color: black;
              }
              .container {
                background: white;
                box-shadow: none;
              }
              .section {
                background: #f8fafc;
                border: 1px solid #e2e8f0;
              }
              .final-rate {
                background: #059669;
              }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">YouPal Group</div>
              <div class="subtitle">Professional Rate Card Calculator</div>
            </div>
            
            <div class="quote-title">Rate Card Quote</div>
            
            <div class="section">
              <div class="section-title">
                📊 Calculation Details
              </div>
              <div class="calculation-type">
                ${type === 'custom' ? 'Custom Resource Calculator' : 'SWAT Team Calculator'}
              </div>
              
              <div class="grid">
                <div class="row">
                  <span class="label">Calculation Type:</span>
                  <span class="value">${type === 'custom' ? 'Custom Resource' : 'SWAT Team'}</span>
                </div>
                <div class="row">
                  <span class="label">Generated On:</span>
                  <span class="value">${new Date(timestamp).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            
            <div class="section">
              <div class="section-title">
                💰 Rate Breakdown
              </div>
              
              <div class="breakdown">
                <div class="breakdown-title">Calculation Components</div>
                
                                 <div class="breakdown-row">
                   <span class="label">Base Rate:</span>
                   <span class="value">د.إ${result.breakdown.base.toLocaleString()}</span>
                 </div>
                
                <div class="breakdown-row">
                  <span class="label">Regional Multiplier:</span>
                  <span class="value">${result.breakdown.regional}x</span>
                </div>
                
                <div class="breakdown-row">
                  <span class="label">Seniority Multiplier:</span>
                  <span class="value">${result.breakdown.seniority}x</span>
                </div>
                
                ${result.breakdown.workload ? `
                <div class="breakdown-row">
                  <span class="label">Workload Percentage:</span>
                  <span class="value">${result.breakdown.workload}%</span>
                </div>
                ` : ''}
                
                ${result.breakdown.duration ? `
                <div class="breakdown-row">
                  <span class="label">Duration Discount:</span>
                  <span class="value">-${result.breakdown.duration}%</span>
                </div>
                ` : ''}
                
                ${result.breakdown.swatDiscount ? `
                <div class="breakdown-row">
                  <span class="label">SWAT Discount:</span>
                  <span class="value">-${result.breakdown.swatDiscount}%</span>
                </div>
                ` : ''}
              </div>
            </div>
            
            <div class="final-rate">
              <div class="final-rate-value">
                ${result.finalRate.toLocaleString()} ${result.currency}
              </div>
              <div class="final-rate-label">Final Monthly Rate</div>
            </div>
            
            <div class="footer">
              <div class="company-info">
                <strong>YouPal Group</strong><br>
                Professional IT Solutions & Consulting
              </div>
              
              <div class="contact-info">
                <span>📧 info@youpalgroup.se</span>
                <span>🌐 youpalgroup.se</span>
                <span>📞 +46 70 123 4567</span>
              </div>
              
              <div style="margin-top: 20px; font-size: 12px; color: #64748b;">
                This quote is valid for 30 days from the generation date.<br>
                Generated on ${new Date(timestamp).toLocaleString()}
              </div>
            </div>
          </div>
        </body>
      </html>
    `

    // For now, return HTML content with proper headers
    // This generates a professional HTML file that can be opened in any browser
    // In production, you would use Puppeteer or similar to convert HTML to actual PDF
    return new NextResponse(htmlContent, {
      headers: {
        'Content-Type': 'text/html',
        'Content-Disposition': 'attachment; filename="rate-card-quote.html"',
      },
    })
  } catch (error) {
    console.error('PDF API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    )
  }
} 