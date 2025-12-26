import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Database {
  public: {
    Tables: {
      regions: {
        Row: {
          id: string
          name: string
          multiplier: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          multiplier: number
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          multiplier?: number
          created_at?: string
        }
      }
      roles: {
        Row: {
          id: string
          name: string
          base_rate: number
          category: 'custom' | 'swat'
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          base_rate: number
          category: 'custom' | 'swat'
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          base_rate?: number
          category?: 'custom' | 'swat'
          created_at?: string
        }
      }
      seniority_levels: {
        Row: {
          id: string
          name: string
          multiplier: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          multiplier: number
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          multiplier?: number
          created_at?: string
        }
      }
      currencies: {
        Row: {
          id: string
          code: string
          symbol: string
          exchange_rate: number
          created_at: string
        }
        Insert: {
          id?: string
          code: string
          symbol: string
          exchange_rate: number
          created_at?: string
        }
        Update: {
          id?: string
          code?: string
          symbol?: string
          exchange_rate?: number
          created_at?: string
        }
      }
    }
  }
} 