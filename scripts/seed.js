import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'
import { join } from 'path'

// Load environment variables from .env.local
function loadEnv() {
  try {
    const envPath = join(process.cwd(), '.env.local')
    const envContent = readFileSync(envPath, 'utf8')
    
    envContent.split('\n').forEach(line => {
      const [key, value] = line.split('=')
      if (key && value) {
        process.env[key.trim()] = value.trim()
      }
    })
  } catch (error) {
    console.error('Warning: Could not load .env.local file')
  }
}

loadEnv()

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase environment variables')
  console.error('Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...')

    // Seed regions with correct multipliers
    const regions = [
      { name: 'Euro Asia', multiplier: 1.0 },
      { name: 'Middle East', multiplier: 1.15 },
      { name: 'Europe', multiplier: 1.3 },
      { name: 'North America', multiplier: 1.4 },
    ]

    for (const region of regions) {
      const { error } = await supabase
        .from('regions')
        .insert(region)
      
      if (error) {
        console.error('Error seeding regions:', error)
      } else {
        console.log(`✅ Seeded region: ${region.name}`)
      }
    }

    // Seed roles with correct base rates
    const roles = [
      // Custom Resource Roles
      { name: 'Database Developer', base_rate: 8000, category: 'custom' },
      { name: 'Full Stack Developer', base_rate: 10000, category: 'custom' },
      { name: 'Frontend Developer', base_rate: 9000, category: 'custom' },
      { name: 'Backend Developer', base_rate: 9500, category: 'custom' },
      { name: 'QA Engineer', base_rate: 7000, category: 'custom' },
      { name: 'DevOps Engineer', base_rate: 8500, category: 'custom' },
      { name: 'UI/UX Designer', base_rate: 7500, category: 'custom' },
      
      // SWAT Team Roles
      { name: 'Product Owner', base_rate: 9000, category: 'swat' },
      { name: 'Solution Architect', base_rate: 11000, category: 'swat' },
      { name: 'Technical Lead', base_rate: 10000, category: 'swat' },
      { name: 'Scrum Master', base_rate: 8000, category: 'swat' },
      { name: 'Business Analyst', base_rate: 7500, category: 'swat' },
    ]

    for (const role of roles) {
      const { error } = await supabase
        .from('roles')
        .insert(role)
      
      if (error) {
        console.error('Error seeding roles:', error)
      } else {
        console.log(`✅ Seeded role: ${role.name}`)
      }
    }

    // Seed seniority levels with correct multipliers
    const seniorityLevels = [
      { name: 'Intermediate (1.0)', multiplier: 1.0 },
      { name: 'Advanced (1.25)', multiplier: 1.25 },
      { name: 'Expert (1.6)', multiplier: 1.6 },
    ]

    for (const level of seniorityLevels) {
      const { error } = await supabase
        .from('seniority_levels')
        .insert(level)
      
      if (error) {
        console.error('Error seeding seniority levels:', error)
      } else {
        console.log(`✅ Seeded seniority level: ${level.name}`)
      }
    }

    // Seed currencies with AED as base currency
    const currencies = [
      { code: 'AED', symbol: 'د.إ', exchange_rate: 1.0 },
      { code: 'USD', symbol: '$', exchange_rate: 0.27 },
      { code: 'EUR', symbol: '€', exchange_rate: 0.23 },
      { code: 'GBP', symbol: '£', exchange_rate: 0.20 },
      { code: 'PKR', symbol: '₨', exchange_rate: 76.0 },
    ]

    for (const currency of currencies) {
      const { error } = await supabase
        .from('currencies')
        .insert(currency)
      
      if (error) {
        console.error('Error seeding currencies:', error)
      } else {
        console.log(`✅ Seeded currency: ${currency.code}`)
      }
    }

    console.log('🎉 Database seeding completed successfully!')
  } catch (error) {
    console.error('❌ Error seeding database:', error)
  }
}

async function main() {
  console.log('🚀 Starting database seeding...')
  
  try {
    await seedDatabase()
    console.log('✅ Seeding completed successfully!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Seeding failed:', error)
    process.exit(1)
  }
}

main() 