import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { getGymTrainers } from '../../lib/api';
import { colors } from '../../constants';

export default function PersonalTrainingScreen() {
  const { gymId } = useLocalSearchParams<{ gymId: string }>();

  const { data: trainers = [], isLoading } = useQuery({
    queryKey: ['trainers', gymId],
    queryFn: () => getGymTrainers(gymId!),
    enabled: !!gymId,
  });

  const handleSelectTrainer = (trainerId: string) => {
    router.push({
      pathname: '/booking/trainer/[id]',
      params: { id: trainerId, gymId },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-border">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center mr-2"
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-text">Personal Training</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 pt-4">
          <Text className="text-xl font-bold text-text mb-4">Select Trainer</Text>

          {isLoading ? (
            <Text className="text-text-secondary">Loading trainers...</Text>
          ) : trainers.length === 0 ? (
            <Text className="text-text-secondary">No trainers available</Text>
          ) : (
            trainers.map((trainer) => (
              <TouchableOpacity
                key={trainer.id}
                onPress={() => handleSelectTrainer(trainer.id)}
                className="flex-row items-center py-4 border-b border-border"
              >
                {/* Avatar */}
                <View className="w-14 h-14 bg-gray-200 rounded-full overflow-hidden mr-4">
                  {trainer.avatar_url ? (
                    <Image
                      source={{ uri: trainer.avatar_url }}
                      className="w-full h-full"
                      contentFit="cover"
                    />
                  ) : (
                    <View className="w-full h-full items-center justify-center">
                      <Ionicons name="person" size={24} color={colors.textSecondary} />
                    </View>
                  )}
                </View>

                {/* Info */}
                <View className="flex-1">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-lg font-semibold text-text">
                      {trainer.name}
                    </Text>
                    <Text className="text-primary font-semibold">
                      ₹ {trainer.hourly_rate} / Hour
                    </Text>
                  </View>
                  <Text
                    className="text-text-secondary text-sm mt-1"
                    numberOfLines={2}
                  >
                    {trainer.bio ||
                      'A certified fitness coach with a passion for helping people unlock their true strength...'}
                  </Text>
                </View>

                {/* Arrow */}
                <Ionicons
                  name="chevron-forward"
                  size={24}
                  color={colors.primary}
                  style={{ marginLeft: 8 }}
                />
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
