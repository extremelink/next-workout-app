import { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { Button } from '../../../components/ui';
import { getGymById, getGymTrainers } from '../../../lib/api';
import { useCartStore } from '../../../stores';
import { colors, SLOT_TIMES } from '../../../constants';
import { Slot } from '../../../lib/database.types';

// Generate dates for the next 7 days
const generateDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    dates.push(date);
  }
  return dates;
};

const formatDate = (date: Date) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return {
    month: months[date.getMonth()],
    date: date.getDate(),
    day: days[date.getDay()],
    full: `${months[date.getMonth()]}' ${date.getFullYear().toString().slice(-2)}`,
  };
};

export default function TrainerDetailScreen() {
  const { id: trainerId, gymId } = useLocalSearchParams<{
    id: string;
    gymId: string;
  }>();
  const [showSchedule, setShowSchedule] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const { addItem } = useCartStore();

  const dates = useMemo(() => generateDates(), []);

  const { data: gym } = useQuery({
    queryKey: ['gym', gymId],
    queryFn: () => getGymById(gymId!),
    enabled: !!gymId,
  });

  const { data: trainers = [] } = useQuery({
    queryKey: ['trainers', gymId],
    queryFn: () => getGymTrainers(gymId!),
    enabled: !!gymId,
  });

  const trainer = trainers.find((t) => t.id === trainerId);

  const handleContinue = () => {
    if (!selectedTime || !gym || !trainer) return;

    const slot: Slot = {
      id: `${gymId}-${trainerId}-${selectedDate.toISOString()}-${selectedTime}`,
      gym_id: gymId!,
      date: selectedDate.toISOString().split('T')[0],
      time: selectedTime,
      type: 'personal',
      trainer_id: trainerId!,
      capacity: 1,
      booked_count: 0,
      price: trainer.hourly_rate,
      created_at: new Date().toISOString(),
    };

    addItem({ slot, gym, trainer });

    router.push({
      pathname: '/booking/cart',
      params: { gymId },
    });
  };

  if (!trainer) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text>Trainer not found</Text>
      </SafeAreaView>
    );
  }

  const selectedDateFormatted = formatDate(selectedDate);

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
        <Text className="text-lg font-semibold text-text">{trainer.name}</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {!showSchedule ? (
          <View className="px-4 pt-6">
            {/* Profile Header */}
            <View className="items-center mb-6">
              <View className="w-24 h-24 bg-gray-200 rounded-full overflow-hidden mb-4">
                {trainer.avatar_url ? (
                  <Image
                    source={{ uri: trainer.avatar_url }}
                    className="w-full h-full"
                    contentFit="cover"
                  />
                ) : (
                  <View className="w-full h-full items-center justify-center">
                    <Ionicons name="person" size={40} color={colors.textSecondary} />
                  </View>
                )}
              </View>
              <Text className="text-text-secondary">{trainer.phone}</Text>
              <Text className="text-text-secondary">{trainer.email}</Text>
            </View>

            {/* Bio */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-text mb-2">Bio</Text>
              <View className="border border-primary rounded-xl p-4">
                <Text className="text-text leading-6">{trainer.bio}</Text>
              </View>
            </View>

            {/* Qualification */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-text mb-2">
                Qualification
              </Text>
              <View className="border border-primary rounded-xl p-4">
                {trainer.qualifications?.map((qual, index) => (
                  <Text key={index} className="text-text py-1">
                    {qual}
                  </Text>
                ))}
              </View>
            </View>

            {/* Specialization */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-text mb-2">
                Specialization
              </Text>
              <View className="border border-primary rounded-xl p-4">
                {trainer.specializations?.map((spec, index) => (
                  <Text key={index} className="text-text py-1">
                    {spec}
                  </Text>
                ))}
              </View>
            </View>

            {/* Years of Experience */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-text mb-2">
                Years of Experience
              </Text>
              <View className="border border-primary rounded-xl p-4">
                <Text className="text-text">{trainer.experience_years} years</Text>
              </View>
            </View>

            {/* Photos Placeholder */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-text mb-2">Photos</Text>
              <View className="h-40 bg-gray-100 rounded-xl items-center justify-center">
                <Text className="text-text-secondary">Trainer photos</Text>
              </View>
            </View>
          </View>
        ) : (
          /* Schedule View */
          <View>
            {/* Month Header */}
            <View className="flex-row items-center justify-between px-4 py-3">
              <TouchableOpacity>
                <Ionicons name="chevron-back" size={24} color={colors.primary} />
              </TouchableOpacity>
              <Text className="text-lg font-semibold text-text">
                {selectedDateFormatted.full}
              </Text>
              <TouchableOpacity>
                <Ionicons name="chevron-forward" size={24} color={colors.primary} />
              </TouchableOpacity>
            </View>

            {/* Date Picker */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}
            >
              {dates.map((date, index) => {
                const formatted = formatDate(date);
                const isSelected =
                  date.toDateString() === selectedDate.toDateString();
                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setSelectedDate(date)}
                    className={`items-center justify-center w-16 h-20 rounded-xl mr-2 ${
                      isSelected ? 'bg-text' : 'bg-white border border-border'
                    }`}
                  >
                    <Text
                      className={`text-sm ${
                        isSelected ? 'text-white' : 'text-text-secondary'
                      }`}
                    >
                      {formatted.month},{formatted.date}
                    </Text>
                    <Text
                      className={`text-sm font-medium ${
                        isSelected ? 'text-white' : 'text-text'
                      }`}
                    >
                      {formatted.day}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Divider */}
            <View className="h-px bg-border mx-4" />

            {/* Morning Slots */}
            <View className="px-4 pt-4">
              <Text className="text-lg font-semibold text-text text-center mb-4">
                Morning
              </Text>
              <View className="flex-row flex-wrap justify-center gap-3">
                {SLOT_TIMES.morning.map((time) => {
                  const isSelected = selectedTime === time;
                  return (
                    <TouchableOpacity
                      key={time}
                      onPress={() => setSelectedTime(time)}
                      className={`px-6 py-3 rounded-xl border-2 ${
                        isSelected
                          ? 'bg-primary border-primary'
                          : 'bg-white border-primary'
                      }`}
                    >
                      <Text
                        className={`font-medium ${
                          isSelected ? 'text-white' : 'text-primary'
                        }`}
                      >
                        {time}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Evening Slots */}
            <View className="px-4 pt-6 pb-6">
              <Text className="text-lg font-semibold text-text text-center mb-4">
                Evening
              </Text>
              <View className="flex-row flex-wrap justify-center gap-3">
                {SLOT_TIMES.evening.map((time) => {
                  const isSelected = selectedTime === time;
                  return (
                    <TouchableOpacity
                      key={time}
                      onPress={() => setSelectedTime(time)}
                      className={`px-6 py-3 rounded-xl border-2 ${
                        isSelected
                          ? 'bg-primary border-primary'
                          : 'bg-white border-primary'
                      }`}
                    >
                      <Text
                        className={`font-medium ${
                          isSelected ? 'text-white' : 'text-primary'
                        }`}
                      >
                        {time}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      <SafeAreaView edges={['bottom']} className="bg-white border-t border-border">
        <View className="px-4 py-3">
          {!showSchedule ? (
            <Button
              title="Continue"
              onPress={() => setShowSchedule(true)}
              fullWidth
              size="lg"
            />
          ) : selectedTime ? (
            <Button
              title="Add to Cart"
              onPress={handleContinue}
              fullWidth
              size="lg"
            />
          ) : (
            <Button
              title="Select a time slot"
              disabled
              fullWidth
              size="lg"
            />
          )}
        </View>
      </SafeAreaView>
    </SafeAreaView>
  );
}
