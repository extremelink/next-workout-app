import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/ui';
import { colors } from '../../constants';

export default function ConfirmationScreen() {
  const handleGoHome = () => {
    router.replace('/(tabs)');
  };

  const handleViewBookings = () => {
    router.replace('/(tabs)/bookings');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-6">
        {/* Logo */}
        <View className="flex-row items-center mb-12">
          <View className="w-12 h-12 bg-primary-light rounded-full items-center justify-center mr-2">
            <Text className="text-2xl">🏋️</Text>
          </View>
          <Text className="text-2xl font-bold text-text">Next Workout</Text>
        </View>

        {/* Success Icon */}
        <View className="w-20 h-20 bg-success rounded-full items-center justify-center mb-6">
          <Ionicons name="checkmark" size={48} color="white" />
        </View>

        {/* Success Message */}
        <Text className="text-2xl font-bold text-text mb-2">Thank You!</Text>
        <Text className="text-lg text-text-secondary text-center">
          Your booking is confirmed
        </Text>

        {/* Info Card */}
        <View className="w-full bg-primary-light rounded-xl p-4 mt-8">
          <View className="flex-row items-center">
            <Ionicons name="information-circle" size={24} color={colors.primary} />
            <Text className="text-text ml-2 flex-1">
              You will receive a confirmation SMS with booking details
            </Text>
          </View>
        </View>

        {/* Buttons */}
        <View className="w-full mt-8">
          <Button
            title="View Bookings"
            onPress={handleViewBookings}
            fullWidth
            size="lg"
          />
          <Button
            title="Back to Home"
            onPress={handleGoHome}
            variant="outline"
            fullWidth
            size="lg"
            className="mt-3"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
