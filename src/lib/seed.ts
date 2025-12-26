import { supabase } from './supabase'

export async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...')

    // Seed regions
    const regions = [
      { name: 'Euro Asia', multiplier: 1.0 },
      { name: 'Middle East', multiplier: 1.05 },
      { name: 'Europe', multiplier: 1.1 },
      { name: 'North America', multiplier: 1.25 },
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

    // Seed roles
    const roles = [
      // Custom Resource Roles
      { name: 'Database Developer', base_rate: 5000, category: 'custom' },
      { name: 'Full Stack Developer', base_rate: 6000, category: 'custom' },
      { name: 'Frontend Developer', base_rate: 5500, category: 'custom' },
      { name: 'Backend Developer', base_rate: 5800, category: 'custom' },
      { name: 'QA Engineer', base_rate: 4500, category: 'custom' },
      { name: 'DevOps Engineer', base_rate: 6500, category: 'custom' },
      { name: 'UI/UX Designer', base_rate: 5200, category: 'custom' },
      
      // SWAT Team Roles
      { name: 'Product Owner', base_rate: 7000, category: 'swat' },
      { name: 'Solution Architect', base_rate: 8000, category: 'swat' },
      { name: 'Technical Lead', base_rate: 7500, category: 'swat' },
      { name: 'Scrum Master', base_rate: 6000, category: 'swat' },
      { name: 'Business Analyst', base_rate: 5500, category: 'swat' },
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

    // Seed seniority levels
    const seniorityLevels = [
      { name: 'Intermediate (1.0)', multiplier: 1.0 },
      { name: 'Advanced (1.25)', multiplier: 1.25 },
      { name: 'Expert (1.5)', multiplier: 1.5 },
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

    // Seed currencies
    const currencies = [
      { code: 'USD', symbol: '$', exchange_rate: 1.0 },
      { code: 'EUR', symbol: '€', exchange_rate: 0.85 },
      { code: 'GBP', symbol: '£', exchange_rate: 0.73 },
      { code: 'AED', symbol: 'د.إ', exchange_rate: 3.67 },
      { code: 'PKR', symbol: '₨', exchange_rate: 280.0 },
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

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase()
} 