import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// 데이터베이스 타입 정의
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string | null
          full_name: string | null
          avatar_url: string | null
          plan: 'free' | 'premium'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email?: string | null
          full_name?: string | null
          avatar_url?: string | null
          plan?: 'free' | 'premium'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          full_name?: string | null
          avatar_url?: string | null
          plan?: 'free' | 'premium'
          created_at?: string
          updated_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan_name: 'free' | 'premium'
          status: 'active' | 'cancelled' | 'expired'
          current_period_start: string | null
          current_period_end: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          plan_name: 'free' | 'premium'
          status?: 'active' | 'cancelled' | 'expired'
          current_period_start?: string | null
          current_period_end?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          plan_name?: 'free' | 'premium'
          status?: 'active' | 'cancelled' | 'expired'
          current_period_start?: string | null
          current_period_end?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      content_history: {
        Row: {
          id: string
          user_id: string
          content_type: 'blog' | 'social' | 'email' | 'product'
          title: string | null
          input_data: any
          generated_content: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          content_type: 'blog' | 'social' | 'email' | 'product'
          title?: string | null
          input_data?: any
          generated_content: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          content_type?: 'blog' | 'social' | 'email' | 'product'
          title?: string | null
          input_data?: any
          generated_content?: string
          created_at?: string
        }
      }
      usage_limits: {
        Row: {
          id: string
          user_id: string
          content_type: 'blog' | 'social' | 'email' | 'product'
          count: number
          period_start: string
          period_end: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          content_type: 'blog' | 'social' | 'email' | 'product'
          count?: number
          period_start?: string
          period_end?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          content_type?: 'blog' | 'social' | 'email' | 'product'
          count?: number
          period_start?: string
          period_end?: string
          created_at?: string
          updated_at?: string
        }
      }
      content_templates: {
        Row: {
          id: string
          name: string
          type: 'blog' | 'social' | 'email' | 'product'
          description: string | null
          is_premium: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          type: 'blog' | 'social' | 'email' | 'product'
          description?: string | null
          is_premium?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          type?: 'blog' | 'social' | 'email' | 'product'
          description?: string | null
          is_premium?: boolean
          created_at?: string
        }
      }
    }
  }
}







