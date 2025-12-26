import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, company, message, calculationData } = body

    if (!name || !email || !company) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if RESEND_API_KEY is available
    const resendApiKey = process.env.RESEND_API_KEY
    if (!resendApiKey) {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      )
    }

    const resend = new Resend(resendApiKey)
    const { type, form, result } = calculationData

    // Create email content
    const subject = `Rate Card Quote - ${type === 'custom' ? 'Custom Resource' : 'SWAT Team'}`
    
    const emailContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Rate Card Quote - YouPal Group</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              background-color: #f8f9fa;
            }
            .email-container {
              background: white;
              border-radius: 8px;
              padding: 30px;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            }
            .header {
              text-align: center;
              border-bottom: 3px solid #3b82f6;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .logo {
              font-size: 28px;
              font-weight: bold;
              color: #3b82f6;
              margin-bottom: 5px;
            }
            .subtitle {
              color: #6b7280;
              font-size: 16px;
            }
            .quote-title {
              font-size: 24px;
              font-weight: bold;
              color: #1f2937;
              margin-bottom: 20px;
              text-align: center;
            }
            .section {
              margin: 20px 0;
              padding: 20px;
              background: #f8fafc;
              border-radius: 6px;
              border-left: 4px solid #3b82f6;
            }
            .section-title {
              font-size: 18px;
              font-weight: bold;
              color: #1f2937;
              margin-bottom: 15px;
            }
            .info-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 15px;
              margin-bottom: 20px;
            }
            .info-item {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              border-bottom: 1px solid #e5e7eb;
            }
            .info-item:last-child {
              border-bottom: none;
            }
            .label {
              font-weight: 500;
              color: #6b7280;
            }
            .value {
              font-weight: bold;
              color: #1f2937;
            }
            .final-rate {
              background: linear-gradient(135deg, #059669, #10b981);
              color: white;
              padding: 25px;
              border-radius: 8px;
              text-align: center;
              margin: 25px 0;
            }
            .final-rate-value {
              font-size: 32px;
              font-weight: bold;
              margin-bottom: 5px;
            }
            .final-rate-label {
              font-size: 14px;
              opacity: 0.9;
            }
            .breakdown {
              background: #f1f5f9;
              border-radius: 6px;
              padding: 20px;
              margin-top: 15px;
            }
            .breakdown-title {
              font-size: 16px;
              font-weight: bold;
              color: #1f2937;
              margin-bottom: 15px;
            }
            .breakdown-item {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              border-bottom: 1px solid #e2e8f0;
            }
            .breakdown-item:last-child {
              border-bottom: none;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 2px solid #e5e7eb;
              color: #6b7280;
            }
            .company-info {
              margin-bottom: 15px;
            }
            .contact-info {
              display: flex;
              justify-content: center;
              gap: 20px;
              font-size: 14px;
            }
            .contact-item {
              display: flex;
              align-items: center;
              gap: 5px;
            }
            @media (max-width: 600px) {
              .info-grid {
                grid-template-columns: 1fr;
              }
              .contact-info {
                flex-direction: column;
                gap: 10px;
              }
            }
          </style>
        </head>
        <body>
          <div class="email-container">
            <div class="header">
              <div class="logo">YouPal Group</div>
              <div class="subtitle">Professional IT Solutions & Consulting</div>
            </div>
            
            <div class="quote-title">Rate Card Quote</div>
            
            <div class="section">
              <div class="section-title">📋 Request Details</div>
              <div class="info-grid">
                <div class="info-item">
                  <span class="label">Name:</span>
                  <span class="value">${name}</span>
                </div>
                <div class="info-item">
                  <span class="label">Company:</span>
                  <span class="value">${company}</span>
                </div>
                <div class="info-item">
                  <span class="label">Email:</span>
                  <span class="value">${email}</span>
                </div>
                <div class="info-item">
                  <span class="label">Calculation Type:</span>
                  <span class="value">${type === 'custom' ? 'Custom Resource' : 'SWAT Team'}</span>
                </div>
              </div>
              ${message ? `
              <div style="margin-top: 15px; padding: 15px; background: #fef3c7; border-radius: 4px; border-left: 4px solid #f59e0b;">
                <strong>Message:</strong> ${message}
              </div>
              ` : ''}
            </div>
            
            <div class="section">
              <div class="section-title">💰 Rate Breakdown</div>
              <div class="breakdown">
                <div class="breakdown-title">Calculation Components</div>
                <div class="breakdown-item">
                  <span class="label">Base Rate:</span>
                  <span class="value">$${result.breakdown.base.toLocaleString()}</span>
                </div>
                <div class="breakdown-item">
                  <span class="label">Regional Multiplier:</span>
                  <span class="value">${result.breakdown.regional}x</span>
                </div>
                <div class="breakdown-item">
                  <span class="label">Seniority Multiplier:</span>
                  <span class="value">${result.breakdown.seniority}x</span>
                </div>
                ${result.breakdown.workload ? `
                <div class="breakdown-item">
                  <span class="label">Workload Percentage:</span>
                  <span class="value">${result.breakdown.workload}%</span>
                </div>
                ` : ''}
                ${result.breakdown.duration ? `
                <div class="breakdown-item">
                  <span class="label">Duration Discount:</span>
                  <span class="value">-${result.breakdown.duration}%</span>
                </div>
                ` : ''}
                ${result.breakdown.swatDiscount ? `
                <div class="breakdown-item">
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
                <div class="contact-item">
                  <span>📧</span>
                  <span>info@youpalgroup.se</span>
                </div>
                <div class="contact-item">
                  <span>🌐</span>
                  <span>youpalgroup.se</span>
                </div>
                <div class="contact-item">
                  <span>📞</span>
                  <span>+46 70 123 4567</span>
                </div>
              </div>
              
              <div style="margin-top: 20px; font-size: 12px; color: #9ca3af;">
                This quote is valid for 30 days from the generation date.<br>
                Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
              </div>
            </div>
          </div>
        </body>
      </html>
    `

    console.log('Attempting to send email to:', email)
    console.log('Using Resend API key:', resendApiKey ? 'Present' : 'Missing')

    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: [email],
      subject: subject,
      html: emailContent,
    })

    if (error) {
      console.error('Resend API error:', error)
      return NextResponse.json(
        { error: 'Failed to send email', details: error },
        { status: 500 }
      )
    }

    console.log('Email sent successfully:', data)
    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Email API error:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: error },
      { status: 500 }
    )
  }
} 