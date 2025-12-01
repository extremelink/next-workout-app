import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { getGymById } from '../../lib/api';
import { colors } from '../../constants';

export default function SelectTypeScreen() {
  const { gymId } = useLocalSearchParams<{ gymId: string }>();

  const { data: gym } = useQuery({
    queryKey: ['gym', gymId],
    queryFn: () => getGymById(gymId!),
    enabled: !!gymId,
  });

  const handleSelectType = (type: 'self' | 'personal') => {
    if (type === 'self') {
      router.push({
        pathname: '/booking/self-training',
        params: { gymId },
      });
    } else {
      router.push({
        pathname: '/booking/personal-training',
        params: { gymId },
      });
    }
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
        <Text className="text-lg font-semibold text-text">
          {gym?.name || 'Select Booking Type'}
        </Text>
      </View>

      {/* Content */}
      <View className="flex-1 px-4 pt-6">
        <Text className="text-xl font-bold text-text mb-6">Select</Text>

        {/* Self Training Option */}
        <TouchableOpacity
          onPress={() => handleSelectType('self')}
          className="flex-row items-center justify-between py-4 border-b border-border"
        >
          <View>
            <Text className="text-lg font-semibold text-primary">
              Self Training
            </Text>
            <Text className="text-text-secondary text-sm">
              (30 slots left)
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={colors.primary} />
        </TouchableOpacity>

        {/* Personal Training Option */}
        <TouchableOpacity
          onPress={() => handleSelectType('personal')}
          className="flex-row items-center justify-between py-4 border-b border-border"
        >
          <View>
            <Text className="text-lg font-semibold text-primary">
              Personal Training
            </Text>
            <Text className="text-text-secondary text-sm">
              (2 slots left)
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
