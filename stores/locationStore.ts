import { create } from 'zustand';

interface Location {
  latitude: number;
  longitude: number;
}

interface LocationState {
  location: Location | null;
  address: string | null;
  isLoading: boolean;
  error: string | null;
  setLocation: (location: Location, address?: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  location: null,
  address: null,
  isLoading: false,
  error: null,
  setLocation: (location, address) =>
    set({ location, address: address || null, error: null }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
}));
