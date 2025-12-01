import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { Button } from '../../components/ui';
import {
  getGymById,
  getGymEquipments,
  getGymTrainers,
  getGymTestimonials,
} from '../../lib/api';
import { colors } from '../../constants';

const { width } = Dimensions.get('window');

type EquipmentTab = 'cardio' | 'strength';

export default function GymDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [equipmentTab, setEquipmentTab] = useState<EquipmentTab>('cardio');
  const [isFavorite, setIsFavorite] = useState(false);

  const { data: gym, isLoading: isLoadingGym } = useQuery({
    queryKey: ['gym', id],
    queryFn: () => getGymById(id!),
    enabled: !!id,
  });

  const { data: equipments = [] } = useQuery({
    queryKey: ['equipments', id],
    queryFn: () => getGymEquipments(id!),
    enabled: !!id,
  });

  const { data: testimonials = [] } = useQuery({
    queryKey: ['testimonials', id],
    queryFn: () => getGymTestimonials(id!),
    enabled: !!id,
  });

  if (isLoadingGym || !gym) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${gym.name} on Next Workout!`,
        title: gym.name,
      });
    } catch {}
  };

  const handleBookSlot = () => {
    router.push({
      pathname: '/booking/select-type',
      params: { gymId: gym.id },
    });
  };

  const filteredEquipments = equipments.filter((e) => e.type === equipmentTab);

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <View className="relative">
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveImageIndex(index);
            }}
            scrollEventThrottle={16}
          >
            {(gym.images?.length ? gym.images : ['https://via.placeholder.com/800x600']).map(
              (image, index) => (
                <Image
                  key={index}
                  source={{ uri: image }}
                  style={{ width, height: 280 }}
                  contentFit="cover"
                />
              )
            )}
          </ScrollView>

          {/* Top Bar */}
          <SafeAreaView className="absolute top-0 left-0 right-0" edges={['top']}>
            <View className="flex-row items-center justify-between px-4 py-2">
              <TouchableOpacity
                onPress={() => router.back()}
                className="w-10 h-10 bg-white/90 rounded-full items-center justify-center"
              >
                <Ionicons name="arrow-back" size={24} color={colors.text} />
              </TouchableOpacity>
              <View className="flex-row gap-2">
                <TouchableOpacity
                  onPress={handleShare}
                  className="w-10 h-10 bg-white/90 rounded-full items-center justify-center"
                >
                  <Ionicons name="share-social-outline" size={22} color={colors.text} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setIsFavorite(!isFavorite)}
                  className="w-10 h-10 bg-white/90 rounded-full items-center justify-center"
                >
                  <Ionicons
                    name={isFavorite ? 'heart' : 'heart-outline'}
                    size={22}
                    color={isFavorite ? colors.error : colors.text}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>

          {/* Image Indicators */}
          <View className="absolute bottom-4 left-0 right-0 flex-row justify-center gap-1.5">
            {gym.images?.map((_, index) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === activeImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </View>
        </View>

        {/* Gym Info */}
        <View className="px-4 pt-4">
          {/* Header */}
          <View className="flex-row items-start">
            <View className="w-12 h-12 bg-gray-100 rounded-full items-center justify-center mr-3">
              <Ionicons name="barbell" size={24} color={colors.textSecondary} />
            </View>
            <View className="flex-1">
              <Text className="text-xl font-bold text-text">{gym.name}</Text>
              <Text className="text-text-secondary mt-0.5">
                {gym.address} | 0.5 km
              </Text>
              <View className="flex-row items-center mt-1">
                <Ionicons name="star" size={16} color="#FBBF24" />
                <Text className="font-medium text-text ml-1">
                  {gym.rating.toFixed(1)}
                </Text>
                <Text className="text-text-secondary ml-1">
                  ({gym.rating_count > 1000
                    ? `${(gym.rating_count / 1000).toFixed(1)}K+`
                    : gym.rating_count})
                </Text>
              </View>
            </View>
          </View>

          {/* View in Maps */}
          <TouchableOpacity className="flex-row items-center mt-3 self-start bg-primary-light px-3 py-1.5 rounded-full">
            <Image
              source={{
                uri: 'https://www.gstatic.com/images/branding/product/1x/maps_48dp.png',
              }}
              className="w-5 h-5 mr-1.5"
            />
            <Text className="text-primary font-medium text-sm">View in Maps</Text>
          </TouchableOpacity>

          {/* Equipments Section */}
          <View className="mt-6">
            <Text className="text-lg font-semibold text-text mb-3">Equipments</Text>
            {/* Tabs */}
            <View className="flex-row border-b border-border">
              <TouchableOpacity
                onPress={() => setEquipmentTab('cardio')}
                className={`pb-2 mr-6 ${
                  equipmentTab === 'cardio' ? 'border-b-2 border-text' : ''
                }`}
              >
                <Text
                  className={`font-medium ${
                    equipmentTab === 'cardio'
                      ? 'text-text'
                      : 'text-text-secondary'
                  }`}
                >
                  Cardio
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setEquipmentTab('strength')}
                className={`pb-2 ${
                  equipmentTab === 'strength' ? 'border-b-2 border-text' : ''
                }`}
              >
                <Text
                  className={`font-medium ${
                    equipmentTab === 'strength'
                      ? 'text-text'
                      : 'text-text-secondary'
                  }`}
                >
                  Strength
                </Text>
              </TouchableOpacity>
            </View>
            {/* Equipment List */}
            <View className="mt-3">
              {filteredEquipments.slice(0, 6).map((equipment) => (
                <Text key={equipment.id} className="text-text py-1">
                  {equipment.name}
                </Text>
              ))}
            </View>
            <TouchableOpacity className="mt-2">
              <Text className="text-primary font-medium">
                View all equipments
              </Text>
            </TouchableOpacity>
          </View>

          {/* Amenities Section */}
          <View className="mt-6">
            <Text className="text-lg font-semibold text-text mb-3">Amenities</Text>
            <View>
              {gym.amenities?.slice(0, 6).map((amenity, index) => (
                <Text key={index} className="text-text py-1">
                  {amenity}
                </Text>
              ))}
            </View>
            <TouchableOpacity className="mt-2">
              <Text className="text-primary font-medium">View all amenities</Text>
            </TouchableOpacity>
          </View>

          {/* Transformations Section */}
          <View className="mt-6">
            <Text className="text-lg font-semibold text-text mb-3">
              Transformations
            </Text>
            <View className="flex-row">
              <View className="flex-1 h-40 bg-gray-100 rounded-xl mr-2 items-center justify-center">
                <Text className="text-text-secondary">Jan 2025</Text>
              </View>
              <View className="flex-1 h-40 bg-gray-100 rounded-xl items-center justify-center">
                <Text className="text-text-secondary">Aug 2025</Text>
              </View>
            </View>
          </View>

          {/* Testimonials Section */}
          <View className="mt-6 mb-6">
            <Text className="text-lg font-semibold text-text mb-3">
              Testimonials
            </Text>
            {testimonials.length > 0 ? (
              <View className="bg-primary-light rounded-xl p-4">
                <Text className="text-text italic">
                  "{testimonials[0].text}"
                </Text>
              </View>
            ) : (
              <Text className="text-text-secondary">No reviews yet</Text>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <SafeAreaView edges={['bottom']} className="bg-white border-t border-border">
        <View className="px-4 py-3">
          <Button
            title="Book a Slot"
            onPress={handleBookSlot}
            fullWidth
            size="lg"
          />
        </View>
      </SafeAreaView>
    </View>
  );
}
