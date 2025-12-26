# Testing Guide - Rate Card Calculator

## Overview

This guide provides comprehensive testing instructions for the Rate Card Calculator application. The application includes dual calculators, live currency conversion, email integration, and PDF export functionality.

## Pre-Testing Setup

### 1. Environment Variables
Ensure your `.env.local` file contains:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
RESEND_API_KEY=your_resend_api_key
EXCHANGE_RATE_API_KEY=your_exchange_rate_api_key
```

### 2. Database Setup
Run the database seeding:
```bash
npm run seed
```

### 3. Start Development Server
```bash
npm run dev
```

## Functional Testing

### 1. Custom Resource Calculator

#### Test Case 1: Basic Calculation
**Steps:**
1. Navigate to Custom Resource Calculator tab
2. Select Region: "Middle East" (1.15x)
3. Select Role: "Full Stack Developer" (د.إ10,000)
4. Select Seniority: "Expert" (1.6x)
5. Select Currency: "USD"

**Expected Result:**
- Base Rate: د.إ10,000
- Regional Multiplier: 1.15x
- Seniority Multiplier: 1.6x
- Final Rate: $5,072 USD (10,000 × 1.15 × 1.6 × 0.27)

#### Test Case 2: Currency Conversion
**Steps:**
1. Complete calculation from Test Case 1
2. Change currency to "EUR"
3. Verify rate updates automatically

**Expected Result:**
- Rate should convert to EUR using live exchange rates
- Display should show €4,312 EUR

#### Test Case 3: All Regions
**Steps:**
1. Test each region with same role and seniority
2. Verify multipliers:
   - Euro Asia: 1.0x
   - Middle East: 1.15x
   - Europe: 1.3x
   - North America: 1.4x

**Expected Result:**
- Rates should increase proportionally with regional multipliers

### 2. SWAT Team Calculator

#### Test Case 4: SWAT Calculation
**Steps:**
1. Navigate to SWAT Team Calculator tab
2. Select Role: "Solution Architect" (د.إ11,000)
3. Select Region: "Europe" (1.3x)
4. Select Seniority: "Advanced" (1.25x)
5. Select Workload: "3 days (60%)"
6. Select Duration: "3 months (-10%)"
7. Select Currency: "AED"

**Expected Result:**
- Base Rate: د.إ11,000
- Regional Multiplier: 1.3x
- Seniority Multiplier: 1.25x
- Workload: 60%
- Duration Discount: -10%
- SWAT Discount: -20%
- Final Rate: د.إ7,722

**Calculation:**
```
((11,000 × 1.3 × 1.25) × 0.6) × 0.9 × 0.8 = 7,722 AED
```

#### Test Case 5: Workload Variations
**Steps:**
1. Use same settings as Test Case 4
2. Test each workload option:
   - 2 days (40%): د.إ5,148
   - 3 days (60%): د.إ7,722
   - 4 days (80%): د.إ10,296
   - Full-time (100%): د.إ12,870

**Expected Result:**
- Rates should scale proportionally with workload percentage

#### Test Case 6: Duration Discounts
**Steps:**
1. Use same settings as Test Case 4
2. Test each duration option:
   - 1 month (0%): د.إ8,580
   - 2 months (-5%): د.إ8,151
   - 3 months (-10%): د.إ7,722
   - 4+ months (-15%): د.إ7,293

**Expected Result:**
- Rates should decrease with longer duration commitments

### 3. Currency Conversion Testing

#### Test Case 7: Live Exchange Rates
**Steps:**
1. Complete a calculation in any calculator
2. Switch between currencies: AED, USD, EUR, GBP, PKR
3. Verify rates update in real-time

**Expected Result:**
- Rates should convert using live exchange rates
- Fallback rates should work if API fails

#### Test Case 8: API Failure Handling
**Steps:**
1. Temporarily disable internet connection
2. Perform currency conversion
3. Verify fallback rates are used

**Expected Result:**
- Application should continue working with fallback rates
- No errors should be displayed

### 4. Email Integration Testing

#### Test Case 9: Email Quote Generation
**Steps:**
1. Complete a calculation in Custom Resource Calculator
2. Click "Email Quote" button
3. Check browser console for API response

**Expected Result:**
- Email should be sent to numandev304@gmail.com
- Success message should appear
- Email should contain calculation details

#### Test Case 10: Email Error Handling
**Steps:**
1. Remove RESEND_API_KEY from environment
2. Try to send email quote
3. Verify error handling

**Expected Result:**
- Error message should be displayed
- Application should not crash

### 5. PDF Export Testing

#### Test Case 11: PDF Generation
**Steps:**
1. Complete a calculation in SWAT Team Calculator
2. Click "Export PDF" button
3. Verify HTML file downloads

**Expected Result:**
- File should download as "rate-card-quote.html"
- File should open in browser with professional styling
- Should contain all calculation details

#### Test Case 12: PDF Error Handling
**Steps:**
1. Disconnect internet temporarily
2. Try to export PDF
3. Verify error handling

**Expected Result:**
- Error message should be displayed
- Application should not crash

## UI/UX Testing

### 1. Responsive Design

#### Test Case 13: Mobile Responsiveness
**Steps:**
1. Open application on mobile device or browser dev tools
2. Test both calculators on different screen sizes
3. Verify all elements are properly sized and accessible

**Expected Result:**
- Layout should adapt to screen size
- All buttons and inputs should be touch-friendly
- No horizontal scrolling

#### Test Case 14: Tab Navigation
**Steps:**
1. Switch between Custom Resource and SWAT Team tabs
2. Verify smooth transitions
3. Check that form state is preserved

**Expected Result:**
- Smooth tab transitions
- Form data should persist between tabs
- Active tab should be clearly indicated

### 2. Loading States

#### Test Case 15: Data Loading
**Steps:**
1. Refresh the page
2. Observe loading states for calculators
3. Verify loading spinners appear

**Expected Result:**
- Loading spinners should appear while data loads
- Calculators should be disabled during loading
- Smooth transition to loaded state

#### Test Case 16: Calculation Loading
**Steps:**
1. Change form values rapidly
2. Verify calculation updates smoothly
3. Check for any lag or performance issues

**Expected Result:**
- Calculations should update in real-time
- No noticeable lag or delays
- Smooth user experience

## Performance Testing

### 1. Load Testing

#### Test Case 17: Multiple Calculations
**Steps:**
1. Perform 10+ rapid calculations
2. Switch between currencies frequently
3. Monitor browser performance

**Expected Result:**
- No memory leaks
- Consistent performance
- Smooth animations

### 2. API Performance

#### Test Case 18: Currency API Response
**Steps:**
1. Monitor network tab in browser dev tools
2. Perform currency conversions
3. Check API response times

**Expected Result:**
- API calls should complete within 2 seconds
- Caching should reduce subsequent call times
- Fallback should work if API is slow

## Error Handling Testing

### 1. Database Errors

#### Test Case 19: Supabase Connection
**Steps:**
1. Temporarily change Supabase URL to invalid value
2. Refresh page
3. Verify fallback data is used

**Expected Result:**
- Application should load with fallback data
- Error should be logged to console
- User should not see error messages

### 2. Form Validation

#### Test Case 20: Incomplete Forms
**Steps:**
1. Try to perform calculations with missing fields
2. Verify no errors occur
3. Check that calculations only happen when all fields are filled

**Expected Result:**
- No errors should occur with incomplete forms
- Calculations should only appear when all fields are selected

## Security Testing

### 1. Environment Variables

#### Test Case 21: API Key Exposure
**Steps:**
1. Check browser dev tools for exposed API keys
2. Verify no sensitive data in client-side code

**Expected Result:**
- No API keys should be visible in client-side code
- All sensitive data should be server-side only

### 2. Input Validation

#### Test Case 22: Malicious Input
**Steps:**
1. Try to inject script tags in form fields
2. Test with special characters
3. Verify input sanitization

**Expected Result:**
- No XSS vulnerabilities
- Special characters should be handled properly
- Form should work normally

## Accessibility Testing

### 1. Keyboard Navigation

#### Test Case 23: Tab Navigation
**Steps:**
1. Navigate through all form elements using Tab key
2. Verify focus indicators are visible
3. Test Enter key functionality

**Expected Result:**
- All elements should be keyboard accessible
- Focus indicators should be clearly visible
- Enter key should work for form submission

### 2. Screen Reader Compatibility

#### Test Case 24: ARIA Labels
**Steps:**
1. Use screen reader to navigate application
2. Verify all elements have proper labels
3. Check for meaningful descriptions

**Expected Result:**
- All interactive elements should have proper labels
- Screen reader should provide meaningful information
- Navigation should be logical

## Browser Compatibility Testing

### Test Case 25: Cross-Browser Testing
**Steps:**
1. Test application in Chrome, Firefox, Safari, Edge
2. Verify all functionality works consistently
3. Check for any browser-specific issues

**Expected Result:**
- Application should work in all modern browsers
- No browser-specific bugs
- Consistent appearance and functionality

## Automated Testing Scripts

### Quick Test Script
```bash
# Run these commands to verify basic functionality
npm run dev
# Open browser and test:
# 1. Custom Resource Calculator
# 2. SWAT Team Calculator  
# 3. Currency conversion
# 4. Email quote
# 5. PDF export
```

### API Testing
```bash
# Test currency API
curl "http://localhost:3000/api/currency?from=AED&to=USD&amount=1000"

# Test email API
curl -X POST http://localhost:3000/api/email \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","company":"Test Co","calculationData":{"type":"custom","form":{},"result":{"finalRate":1000,"currency":"USD"}}}'
```

## Test Results Template

| Test Case | Status | Notes |
|-----------|--------|-------|
| TC1: Basic Calculation | ✅/❌ | |
| TC2: Currency Conversion | ✅/❌ | |
| TC3: All Regions | ✅/❌ | |
| TC4: SWAT Calculation | ✅/❌ | |
| TC5: Workload Variations | ✅/❌ | |
| TC6: Duration Discounts | ✅/❌ | |
| TC7: Live Exchange Rates | ✅/❌ | |
| TC8: API Failure Handling | ✅/❌ | |
| TC9: Email Quote Generation | ✅/❌ | |
| TC10: Email Error Handling | ✅/❌ | |
| TC11: PDF Generation | ✅/❌ | |
| TC12: PDF Error Handling | ✅/❌ | |
| TC13: Mobile Responsiveness | ✅/❌ | |
| TC14: Tab Navigation | ✅/❌ | |
| TC15: Data Loading | ✅/❌ | |
| TC16: Calculation Loading | ✅/❌ | |
| TC17: Multiple Calculations | ✅/❌ | |
| TC18: Currency API Response | ✅/❌ | |
| TC19: Supabase Connection | ✅/❌ | |
| TC20: Incomplete Forms | ✅/❌ | |
| TC21: API Key Exposure | ✅/❌ | |
| TC22: Malicious Input | ✅/❌ | |
| TC23: Tab Navigation | ✅/❌ | |
| TC24: ARIA Labels | ✅/❌ | |
| TC25: Cross-Browser Testing | ✅/❌ | |

## Conclusion

This testing guide ensures comprehensive validation of all application features. Run through all test cases to verify the application meets production standards before deployment.

**Key Testing Priorities:**
1. Business logic accuracy
2. Currency conversion functionality
3. Email and PDF export features
4. Mobile responsiveness
5. Error handling and fallbacks
6. Performance and accessibility

**Expected Test Results:**
- All functional tests should pass
- UI/UX should be smooth and professional
- Error handling should be graceful
- Performance should be optimal
- Accessibility should meet standards 