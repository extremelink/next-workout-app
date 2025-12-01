import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import * as Location from 'expo-location';
import { GymCard } from '../../components/gym';
import { getGyms } from '../../lib/api';
import { useLocationStore, useAuthStore } from '../../stores';
import { colors } from '../../constants';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const { user } = useAuthStore();
  const { location, address, setLocation, setLoading, setError } = useLocationStore();

  const {
    data: gyms = [],
    isLoading,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ['gyms', location?.latitude, location?.longitude],
    queryFn: () =>
      getGyms(
        location ? { lat: location.latitude, lng: location.longitude } : undefined
      ),
  });

  useEffect(() => {
    requestLocation();
  }, []);

  const requestLocation = async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission denied');
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = currentLocation.coords;

      // Reverse geocode to get address
      const [place] = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      const addressText = place
        ? `${place.district || place.subregion || ''}, ${place.city || ''}`
        : 'Unknown location';

      setLocation({ latitude, longitude }, addressText);
    } catch (err) {
      setError('Failed to get location');
    }
  };

  const handleFavoriteToggle = (gymId: string) => {
    setFavorites((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(gymId)) {
        newSet.delete(gymId);
      } else {
        newSet.add(gymId);
      }
      return newSet;
    });
  };

  const filteredGyms = gyms.filter((gym) =>
    gym.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="px-4 py-3 border-b border-border">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity className="flex-row items-center flex-1">
            <View>
              <View className="flex-row items-center">
                <Text className="text-lg font-bold text-text" numberOfLines={1}>
                  {address || 'Select Location'}
                </Text>
                <Ionicons
                  name="chevron-down"
                  size={18}
                  color={colors.text}
                  style={{ marginLeft: 4 }}
                />
              </View>
              <Text className="text-sm text-text-secondary">
                {user?.name || 'Welcome'}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={requestLocation}
            className="w-10 h-10 bg-primary-light rounded-full items-center justify-center"
          >
            <Ionicons name="location" size={22} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-3 mt-4">
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            className="flex-1 ml-2 text-base text-text"
            placeholder="Search gyms..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity>
            <Ionicons name="mic" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        {/* Section Title */}
        <Text className="text-lg font-semibold text-text mt-4 mb-3">
          Top gyms in {address?.split(',')[0] || 'your area'}
        </Text>

        {isLoading ? (
          <View className="items-center justify-center py-12">
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : filteredGyms.length === 0 ? (
          <View className="items-center justify-center py-12">
            <Ionicons name="fitness" size={64} color={colors.border} />
            <Text className="text-text-secondary mt-4 text-center">
              No gyms found in your area
            </Text>
          </View>
        ) : (
          filteredGyms.map((gym) => (
            <GymCard
              key={gym.id}
              gym={gym}
              distance="0.5 km"
              isFavorite={favorites.has(gym.id)}
              onFavoriteToggle={handleFavoriteToggle}
            />
          ))
        )}

        {/* Bottom Padding */}
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
