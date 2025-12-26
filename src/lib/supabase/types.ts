export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string;
          email: string;
          is_admin: boolean;
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          is_admin?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          is_admin?: boolean;
          created_at?: string;
        };
      };
      prop_firms: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          profit_split: number | null;
          max_funding: number | null;
          platforms: string[] | null;
          logo_url: string | null;
          rating: number | null;
          payout_speed: string | null;
          website_url: string | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          profit_split?: number | null;
          max_funding?: number | null;
          platforms?: string[] | null;
          logo_url?: string | null;
          rating?: number | null;
          payout_speed?: string | null;
          website_url?: string | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          profit_split?: number | null;
          max_funding?: number | null;
          platforms?: string[] | null;
          logo_url?: string | null;
          rating?: number | null;
          payout_speed?: string | null;
          website_url?: string | null;
          is_active?: boolean;
          created_at?: string;
        };
      };
      discount_codes: {
        Row: {
          id: string;
          firm_id: string;
          code: string;
          discount_percent: number;
          expiration_date: string | null;
          description: string | null;
          usage_limit: number | null;
          usage_count: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          firm_id: string;
          code: string;
          discount_percent: number;
          expiration_date?: string | null;
          description?: string | null;
          usage_limit?: number | null;
          usage_count?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          firm_id?: string;
          code?: string;
          discount_percent?: number;
          expiration_date?: string | null;
          description?: string | null;
          usage_limit?: number | null;
          usage_count?: number;
          is_active?: boolean;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

// Convenience types
export type UserProfile = Database['public']['Tables']['user_profiles']['Row'];
export type PropFirm = Database['public']['Tables']['prop_firms']['Row'];
export type DiscountCode = Database['public']['Tables']['discount_codes']['Row'];

export type PropFirmInsert = Database['public']['Tables']['prop_firms']['Insert'];
export type PropFirmUpdate = Database['public']['Tables']['prop_firms']['Update'];
export type DiscountCodeInsert = Database['public']['Tables']['discount_codes']['Insert'];
export type DiscountCodeUpdate = Database['public']['Tables']['discount_codes']['Update'];

// Extended types with relations
export interface PropFirmWithDiscounts extends PropFirm {
  discount_codes: DiscountCode[];
}

export interface DiscountCodeWithFirm extends DiscountCode {
  prop_firms: PropFirm;
}
