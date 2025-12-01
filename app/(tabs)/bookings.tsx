import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/ui';
import { colors } from '../../constants';

type TabType = 'upcoming' | 'past';

// Mock bookings data
const mockBookings = {
  upcoming: [
    {
      id: '1',
      gymName: 'OneUp Fitness',
      type: 'Self Training',
      date: '24th Aug',
      day: 'Sun',
      time: '7 pm',
      amount: 299,
      status: 'confirmed',
    },
    {
      id: '2',
      gymName: 'Stealth Fitness',
      type: 'Personal Training',
      trainerName: 'Pratap Singh',
      date: '26th Aug',
      day: 'Tue',
      time: '6 pm',
      amount: 799,
      status: 'confirmed',
    },
  ],
  past: [
    {
      id: '3',
      gymName: 'Fitness 247',
      type: 'Self Training',
      date: '20th Aug',
      day: 'Wed',
      time: '8 am',
      amount: 199,
      status: 'completed',
    },
  ],
};

export default function BookingsScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('upcoming');

  const bookings = mockBookings[activeTab];

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="px-4 py-4 border-b border-border">
        <Text className="text-2xl font-bold text-text">My Bookings</Text>
      </View>

      {/* Tabs */}
      <View className="flex-row px-4 pt-4">
        <TouchableOpacity
          onPress={() => setActiveTab('upcoming')}
          className={`flex-1 py-3 rounded-lg mr-2 ${
            activeTab === 'upcoming' ? 'bg-primary' : 'bg-gray-100'
          }`}
        >
          <Text
            className={`text-center font-semibold ${
              activeTab === 'upcoming' ? 'text-white' : 'text-text-secondary'
            }`}
          >
            Upcoming
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('past')}
          className={`flex-1 py-3 rounded-lg ${
            activeTab === 'past' ? 'bg-primary' : 'bg-gray-100'
          }`}
        >
          <Text
            className={`text-center font-semibold ${
              activeTab === 'past' ? 'text-white' : 'text-text-secondary'
            }`}
          >
            Past
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bookings List */}
      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        {bookings.length === 0 ? (
          <View className="items-center justify-center py-12">
            <Ionicons name="calendar-outline" size={64} color={colors.border} />
            <Text className="text-lg font-semibold text-text mt-4">
              No {activeTab} bookings
            </Text>
            <Text className="text-text-secondary text-center mt-2">
              {activeTab === 'upcoming'
                ? 'Book a gym session to see it here'
                : 'Your completed sessions will appear here'}
            </Text>
          </View>
        ) : (
          bookings.map((booking) => (
            <Card key={booking.id} variant="elevated" className="mb-4 p-4">
              {/* Header Row */}
              <View className="flex-row items-center justify-between mb-3">
                <View className="flex-row items-center">
                  <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-3">
                    <Ionicons
                      name="barbell"
                      size={20}
                      color={colors.textSecondary}
                    />
                  </View>
                  <View>
                    <Text className="text-lg font-semibold text-text">
                      {booking.gymName}
                    </Text>
                    <Text className="text-text-secondary text-sm">
                      {booking.type}
                      {booking.trainerName && ` with ${booking.trainerName}`}
                    </Text>
                  </View>
                </View>
                <View
                  className={`px-3 py-1 rounded-full ${
                    booking.status === 'confirmed'
                      ? 'bg-green-100'
                      : 'bg-gray-100'
                  }`}
                >
                  <Text
                    className={`text-xs font-medium ${
                      booking.status === 'confirmed'
                        ? 'text-green-700'
                        : 'text-text-secondary'
                    }`}
                  >
                    {booking.status === 'confirmed' ? 'Confirmed' : 'Completed'}
                  </Text>
                </View>
              </View>

              {/* Details Row */}
              <View className="flex-row items-center justify-between pt-3 border-t border-border">
                <View className="flex-row items-center">
                  <Ionicons
                    name="calendar-outline"
                    size={18}
                    color={colors.textSecondary}
                  />
                  <Text className="text-text ml-2">
                    {booking.date} ({booking.day}) | {booking.time}
                  </Text>
                </View>
                <Text className="text-primary font-bold">₹{booking.amount}</Text>
              </View>

              {/* Action Buttons */}
              {activeTab === 'upcoming' && (
                <View className="flex-row mt-4 pt-3 border-t border-border">
                  <TouchableOpacity className="flex-1 py-2 mr-2 border border-error rounded-lg">
                    <Text className="text-error text-center font-medium">
                      Cancel
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="flex-1 py-2 bg-primary rounded-lg">
                    <Text className="text-white text-center font-medium">
                      View Details
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {activeTab === 'past' && (
                <TouchableOpacity className="mt-4 pt-3 border-t border-border">
                  <Text className="text-primary text-center font-medium">
                    Book Again
                  </Text>
                </TouchableOpacity>
              )}
            </Card>
          ))
        )}

        {/* Bottom Padding */}
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
