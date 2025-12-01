import { supabase } from '../supabase';
import { Gym, Equipment, Trainer, Testimonial } from '../database.types';

// Mock data for development
const mockGyms: Gym[] = [
  {
    id: '1',
    name: 'OneUp Fitness',
    address: '100ft road, Indranagar',
    lat: 12.9716,
    lng: 77.6412,
    rating: 4.2,
    rating_count: 1300,
    amenities: ['AC', 'Parking', 'Locker Room', 'Posing Room', 'Free Wifi', 'Sauna'],
    hourly_rate: 299,
    images: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800'],
    description: 'A state-of-the-art fitness center with the latest equipment.',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Stealth Fitness',
    address: '100ft road, Indranagar',
    lat: 12.9720,
    lng: 77.6420,
    rating: 4.2,
    rating_count: 1300,
    amenities: ['AC', 'Parking', 'Locker Room'],
    hourly_rate: 249,
    images: ['https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800'],
    description: 'Premium gym with personalized training programs.',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Fitness 247',
    address: '100ft road, Indranagar',
    lat: 12.9725,
    lng: 77.6425,
    rating: 4.2,
    rating_count: 1300,
    amenities: ['AC', 'Parking', 'Free Wifi'],
    hourly_rate: 199,
    images: ['https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800'],
    description: '24/7 gym access for your convenience.',
    created_at: new Date().toISOString(),
  },
];

const mockEquipments: Equipment[] = [
  { id: '1', gym_id: '1', name: 'Treadmill', type: 'cardio', created_at: new Date().toISOString() },
  { id: '2', gym_id: '1', name: 'Kettle Ball', type: 'cardio', created_at: new Date().toISOString() },
  { id: '3', gym_id: '1', name: 'Cross Trainer', type: 'cardio', created_at: new Date().toISOString() },
  { id: '4', gym_id: '1', name: 'Bicycle', type: 'cardio', created_at: new Date().toISOString() },
  { id: '5', gym_id: '1', name: 'Rope Pull', type: 'cardio', created_at: new Date().toISOString() },
  { id: '6', gym_id: '1', name: 'Skipping', type: 'cardio', created_at: new Date().toISOString() },
  { id: '7', gym_id: '1', name: 'Flat Bench Press', type: 'strength', created_at: new Date().toISOString() },
  { id: '8', gym_id: '1', name: 'Inclined Bench Press', type: 'strength', created_at: new Date().toISOString() },
  { id: '9', gym_id: '1', name: 'Declined Bench Press', type: 'strength', created_at: new Date().toISOString() },
  { id: '10', gym_id: '1', name: 'Squat Rack', type: 'strength', created_at: new Date().toISOString() },
  { id: '11', gym_id: '1', name: 'Smith Machine', type: 'strength', created_at: new Date().toISOString() },
  { id: '12', gym_id: '1', name: 'Leg Extension', type: 'strength', created_at: new Date().toISOString() },
];

const mockTrainers: Trainer[] = [
  {
    id: '1',
    gym_id: '1',
    name: 'Pratap Singh',
    bio: 'A certified fitness coach with a passion for helping people unlock their true strength. With years of experience in personal training, strength conditioning, and functional fitness, the focus is on creating custom workout plans that are both challenging and enjoyable.',
    qualifications: ['Msc. Biomechanics, 2004', 'ACE (American Council on Exercise – CPT), 2012', 'NASM (National Academy of Sports Medicine), 2015'],
    specializations: ['HIIT', 'Strength Training'],
    hourly_rate: 799,
    experience_years: 15,
    avatar_url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400',
    phone: '8001379999',
    email: 'pratap@oneupfitness.com',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    gym_id: '1',
    name: 'Shridhar',
    bio: 'A certified fitness coach with a passion for helping people unlock their true strength. With over 10 years of experience in personal training...',
    qualifications: ['BSc Sports Science', 'ISSA Certified'],
    specializations: ['Weight Loss', 'Muscle Building'],
    hourly_rate: 499,
    experience_years: 10,
    avatar_url: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400',
    phone: null,
    email: null,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    gym_id: '1',
    name: 'Manisha',
    bio: 'A certified fitness coach with a passion for helping people unlock their true strength. With over 10 years of experience in personal training...',
    qualifications: ['ACE Certified', 'Yoga Instructor'],
    specializations: ['Yoga', 'Flexibility Training'],
    hourly_rate: 499,
    experience_years: 8,
    avatar_url: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400',
    phone: null,
    email: null,
    created_at: new Date().toISOString(),
  },
];

const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    gym_id: '1',
    user_id: 'user1',
    text: 'Best gym in Indranagar, AC works brilliantly and all the machines are smooth',
    rating: 5,
    created_at: new Date().toISOString(),
  },
];

export async function getGyms(location?: { lat: number; lng: number }): Promise<Gym[]> {
  try {
    const { data, error } = await supabase
      .from('gyms')
      .select('*')
      .order('rating', { ascending: false });

    if (error) {
      console.log('Supabase error fetching gyms:', error);
      throw error;
    }
    console.log('Fetched gyms from Supabase:', data?.length, 'gyms');
    if (data && data.length > 0) {
      console.log('First gym images:', data[0].name, data[0].images);
    }
    return data || mockGyms;
  } catch (err) {
    console.log('Error fetching gyms, using mock data:', err);
    // Return mock data for development
    return mockGyms;
  }
}

export async function getGymById(id: string): Promise<Gym | null> {
  try {
    const { data, error } = await supabase
      .from('gyms')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch {
    return mockGyms.find((g) => g.id === id) || null;
  }
}

export async function getGymEquipments(gymId: string): Promise<Equipment[]> {
  try {
    const { data, error } = await supabase
      .from('equipments')
      .select('*')
      .eq('gym_id', gymId);

    if (error) throw error;
    return data || [];
  } catch {
    return mockEquipments.filter((e) => e.gym_id === gymId);
  }
}

export async function getGymTrainers(gymId: string): Promise<Trainer[]> {
  try {
    const { data, error } = await supabase
      .from('trainers')
      .select('*')
      .eq('gym_id', gymId);

    if (error) throw error;
    return data || [];
  } catch {
    return mockTrainers.filter((t) => t.gym_id === gymId);
  }
}

export async function getGymTestimonials(gymId: string): Promise<Testimonial[]> {
  try {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('gym_id', gymId);

    if (error) throw error;
    return data || [];
  } catch {
    return mockTestimonials.filter((t) => t.gym_id === gymId);
  }
}

export async function searchGyms(query: string): Promise<Gym[]> {
  try {
    const { data, error } = await supabase
      .from('gyms')
      .select('*')
      .ilike('name', `%${query}%`);

    if (error) throw error;
    return data || [];
  } catch {
    return mockGyms.filter((g) =>
      g.name.toLowerCase().includes(query.toLowerCase())
    );
  }
}
