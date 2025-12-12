export type ContentType = 'blog' | 'social' | 'email' | 'product';

export interface ContentHistory {
  id: string;
  user_id: string;
  content_type: ContentType;
  title?: string;
  input_data?: any;
  generated_content: string;
  created_at: string;
}

export interface UsageLimit {
  id: string;
  user_id: string;
  content_type: ContentType;
  count: number;
  period_start: string;
  period_end: string;
  created_at: string;
  updated_at: string;
}

export interface ContentTemplate {
  id: string;
  name: string;
  type: ContentType;
  description?: string;
  is_premium: boolean;
  created_at: string;
}

export interface BlogFormData {
  title: string;
  keywords: string[];
  tone?: string;
  length?: 'short' | 'medium' | 'long';
}

export interface SocialFormData {
  topic: string;
  mood: string;
  platform: 'instagram' | 'twitter' | 'facebook' | 'linkedin';
  length?: 'short' | 'medium' | 'long';
}

export interface EmailFormData {
  purpose: string;
  target_audience: string;
  tone?: string;
  call_to_action?: string;
}

export interface ProductFormData {
  product_name: string;
  features: string[];
  target_audience?: string;
  tone?: string;
}







