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
      users: {
        Row: {
          id: string;
          phone: string;
          name: string | null;
          email: string | null;
          gender: 'male' | 'female' | 'other' | null;
          dob: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          phone: string;
          name?: string | null;
          email?: string | null;
          gender?: 'male' | 'female' | 'other' | null;
          dob?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          phone?: string;
          name?: string | null;
          email?: string | null;
          gender?: 'male' | 'female' | 'other' | null;
          dob?: string | null;
          avatar_url?: string | null;
          updated_at?: string;
        };
      };
      gyms: {
        Row: {
          id: string;
          name: string;
          address: string;
          lat: number;
          lng: number;
          rating: number;
          rating_count: number;
          amenities: string[];
          hourly_rate: number;
          images: string[];
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          address: string;
          lat: number;
          lng: number;
          rating?: number;
          rating_count?: number;
          amenities?: string[];
          hourly_rate: number;
          images?: string[];
          description?: string | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          address?: string;
          lat?: number;
          lng?: number;
          rating?: number;
          rating_count?: number;
          amenities?: string[];
          hourly_rate?: number;
          images?: string[];
          description?: string | null;
        };
      };
      equipments: {
        Row: {
          id: string;
          gym_id: string;
          name: string;
          type: 'cardio' | 'strength';
          created_at: string;
        };
        Insert: {
          id?: string;
          gym_id: string;
          name: string;
          type: 'cardio' | 'strength';
          created_at?: string;
        };
        Update: {
          gym_id?: string;
          name?: string;
          type?: 'cardio' | 'strength';
        };
      };
      trainers: {
        Row: {
          id: string;
          gym_id: string;
          name: string;
          bio: string | null;
          qualifications: string[];
          specializations: string[];
          hourly_rate: number;
          experience_years: number;
          avatar_url: string | null;
          phone: string | null;
          email: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          gym_id: string;
          name: string;
          bio?: string | null;
          qualifications?: string[];
          specializations?: string[];
          hourly_rate: number;
          experience_years?: number;
          avatar_url?: string | null;
          phone?: string | null;
          email?: string | null;
          created_at?: string;
        };
        Update: {
          gym_id?: string;
          name?: string;
          bio?: string | null;
          qualifications?: string[];
          specializations?: string[];
          hourly_rate?: number;
          experience_years?: number;
          avatar_url?: string | null;
          phone?: string | null;
          email?: string | null;
        };
      };
      slots: {
        Row: {
          id: string;
          gym_id: string;
          date: string;
          time: string;
          type: 'self' | 'personal';
          trainer_id: string | null;
          capacity: number;
          booked_count: number;
          price: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          gym_id: string;
          date: string;
          time: string;
          type: 'self' | 'personal';
          trainer_id?: string | null;
          capacity?: number;
          booked_count?: number;
          price: number;
          created_at?: string;
        };
        Update: {
          gym_id?: string;
          date?: string;
          time?: string;
          type?: 'self' | 'personal';
          trainer_id?: string | null;
          capacity?: number;
          booked_count?: number;
          price?: number;
        };
      };
      bookings: {
        Row: {
          id: string;
          user_id: string;
          slot_id: string;
          gym_id: string;
          trainer_id: string | null;
          status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          amount: number;
          payment_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          slot_id: string;
          gym_id: string;
          trainer_id?: string | null;
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          amount: number;
          payment_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          slot_id?: string;
          gym_id?: string;
          trainer_id?: string | null;
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          amount?: number;
          payment_id?: string | null;
          updated_at?: string;
        };
      };
      favorites: {
        Row: {
          id: string;
          user_id: string;
          gym_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          gym_id: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          gym_id?: string;
        };
      };
      testimonials: {
        Row: {
          id: string;
          gym_id: string;
          user_id: string;
          text: string;
          rating: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          gym_id: string;
          user_id: string;
          text: string;
          rating: number;
          created_at?: string;
        };
        Update: {
          gym_id?: string;
          user_id?: string;
          text?: string;
          rating?: number;
        };
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}

// Utility types for easier access
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];

export type InsertTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];

export type UpdateTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];

// Commonly used types
export type User = Tables<'users'>;
export type Gym = Tables<'gyms'>;
export type Equipment = Tables<'equipments'>;
export type Trainer = Tables<'trainers'>;
export type Slot = Tables<'slots'>;
export type Booking = Tables<'bookings'>;
export type Favorite = Tables<'favorites'>;
export type Testimonial = Tables<'testimonials'>;
