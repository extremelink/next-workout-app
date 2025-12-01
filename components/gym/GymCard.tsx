import React from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Card } from '../ui';
import { Gym } from '../../lib/database.types';
import { colors } from '../../constants';

const { width: screenWidth } = Dimensions.get('window');
const cardImageWidth = screenWidth - 32; // Account for padding

interface GymCardProps {
  gym: Gym;
  distance?: string;
  onFavoriteToggle?: (gymId: string) => void;
  isFavorite?: boolean;
}

export function GymCard({
  gym,
  distance,
  onFavoriteToggle,
  isFavorite = false,
}: GymCardProps) {
  const handlePress = () => {
    router.push(`/gym/${gym.id}`);
  };

  const imageUrl = gym.images?.[0] || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800';

  return (
    <Card variant="elevated" className="mb-4" onPress={handlePress}>
      {/* Image */}
      <View style={{ position: 'relative' }}>
        <Image
          source={{ uri: imageUrl }}
          style={{ width: cardImageWidth, height: 192 }}
          contentFit="cover"
        />
        {/* Favorite Button */}
        <TouchableOpacity
          onPress={() => onFavoriteToggle?.(gym.id)}
          className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? colors.error : colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      {/* Info */}
      <View className="p-4">
        <View className="flex-row items-start">
          {/* Gym Icon */}
          <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-3">
            <Ionicons name="barbell" size={20} color={colors.textSecondary} />
          </View>

          <View className="flex-1">
            {/* Name & Rating */}
            <View className="flex-row items-center justify-between">
              <Text className="text-lg font-bold text-text" numberOfLines={1}>
                {gym.name}
              </Text>
            </View>

            {/* Address */}
            <Text className="text-text-secondary text-sm mt-1" numberOfLines={1}>
              {gym.address}
              {distance && ` | ${distance}`}
            </Text>

            {/* Rating */}
            <View className="flex-row items-center mt-2">
              <Ionicons name="star" size={16} color="#FBBF24" />
              <Text className="text-text font-medium ml-1">
                {gym.rating.toFixed(1)}
              </Text>
              <Text className="text-text-secondary ml-1">
                ({gym.rating_count > 1000
                  ? `${(gym.rating_count / 1000).toFixed(1)}K+`
                  : gym.rating_count})
              </Text>
            </View>

            {/* View in Maps */}
            <TouchableOpacity className="flex-row items-center mt-3 self-start bg-primary-light px-3 py-1.5 rounded-full">
              <Image
                source={{ uri: 'https://www.gstatic.com/images/branding/product/1x/maps_48dp.png' }}
                className="w-5 h-5 mr-1.5"
              />
              <Text className="text-primary font-medium text-sm">View in Maps</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Price Tag */}
        <View className="absolute bottom-4 right-4 bg-primary px-3 py-1 rounded-full">
          <Text className="text-white font-semibold">₹{gym.hourly_rate}/hr</Text>
        </View>
      </View>
    </Card>
  );
}
