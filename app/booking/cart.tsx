import { View, Text, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { Button } from '../../components/ui';
import { getGymById } from '../../lib/api';
import { useCartStore } from '../../stores';
import { colors } from '../../constants';

export default function CartScreen() {
  const { gymId } = useLocalSearchParams<{ gymId: string }>();
  const { items, updateQuantity, removeItem, getTotal, clearCart } = useCartStore();

  const { data: gym } = useQuery({
    queryKey: ['gym', gymId],
    queryFn: () => getGymById(gymId!),
    enabled: !!gymId,
  });

  const total = getTotal();

  const handlePay = () => {
    // In a real app, integrate Razorpay here
    router.push('/booking/confirmation');
    clearCart();
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'short',
      weekday: 'short',
    };
    return date.toLocaleDateString('en-IN', options);
  };

  if (items.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-row items-center px-4 py-3 border-b border-border">
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center mr-2"
          >
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-text">Cart</Text>
        </View>
        <View className="flex-1 items-center justify-center px-4">
          <Ionicons name="cart-outline" size={80} color={colors.border} />
          <Text className="text-xl font-semibold text-text mt-4">
            Your cart is empty
          </Text>
          <Text className="text-text-secondary text-center mt-2">
            Add gym sessions to get started
          </Text>
          <Button
            title="Browse Gyms"
            onPress={() => router.replace('/(tabs)')}
            className="mt-6"
          />
        </View>
      </SafeAreaView>
    );
  }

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
        <Text className="text-lg font-semibold text-text">Cart</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Slots Section */}
        <View className="px-4 pt-4">
          <Text className="text-lg font-semibold text-text mb-4">
            Slots ({items.length})
          </Text>

          {items.map((item) => (
            <View
              key={item.slot.id}
              className="flex-row items-center justify-between py-4 border border-primary rounded-xl px-4 mb-3"
            >
              <View className="flex-1">
                <Text className="text-text font-medium">
                  {item.slot.type === 'personal'
                    ? `Personal Training with ${item.trainer?.name}`
                    : 'Self Training'}
                </Text>
                <Text className="text-text-secondary text-sm mt-1">
                  {formatDate(item.slot.date)} | {item.slot.time}
                </Text>
              </View>

              {/* Quantity Controls */}
              <View className="flex-row items-center">
                <TouchableOpacity
                  onPress={() =>
                    updateQuantity(item.slot.id, item.quantity - 1)
                  }
                  className="w-8 h-8 bg-primary items-center justify-center rounded"
                >
                  <Ionicons name="remove" size={20} color="white" />
                </TouchableOpacity>
                <Text className="mx-4 text-xl font-bold text-text">
                  {item.quantity}
                </Text>
                <TouchableOpacity
                  onPress={() =>
                    updateQuantity(item.slot.id, item.quantity + 1)
                  }
                  className="w-8 h-8 bg-primary items-center justify-center rounded"
                >
                  <Ionicons name="add" size={20} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Direction Section */}
        {gym && (
          <View className="px-4 pt-4">
            <Text className="text-lg font-semibold text-text mb-3">
              Direction
            </Text>
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-gray-200 rounded-full items-center justify-center mr-3">
                <Ionicons name="barbell" size={20} color={colors.textSecondary} />
              </View>
              <View className="flex-1">
                <Text className="text-text font-semibold">{gym.name}</Text>
                <Text className="text-text-secondary text-sm">
                  {gym.address} | 0.5 km
                </Text>
              </View>
            </View>
            <TouchableOpacity className="flex-row items-center mt-3 self-start bg-primary-light px-3 py-1.5 rounded-full">
              <Image
                source={{
                  uri: 'https://www.gstatic.com/images/branding/product/1x/maps_48dp.png',
                }}
                className="w-5 h-5 mr-1.5"
              />
              <Text className="text-primary font-medium text-sm">
                View in Maps
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Bill Details */}
        <View className="px-4 pt-6">
          <Text className="text-lg font-semibold text-text mb-3">
            Bill Details
          </Text>
          <View className="border border-primary rounded-xl p-4">
            {items.map((item) => (
              <View
                key={item.slot.id}
                className="flex-row justify-between py-2"
              >
                <Text className="text-text">
                  Slot Price ({item.quantity}x)
                </Text>
                <Text className="text-text font-medium">
                  ₹{' '}
                  {(item.trainer?.hourly_rate || item.slot.price) *
                    item.quantity}
                </Text>
              </View>
            ))}
            <View className="flex-row justify-between pt-2 border-t border-border mt-2">
              <Text className="text-text font-semibold">Total Amount</Text>
              <Text className="text-text font-bold">₹ {total}</Text>
            </View>
          </View>
        </View>

        {/* Terms & Policies */}
        <View className="px-4 pt-6 pb-6">
          <Text className="text-lg font-semibold text-text mb-3">
            Terms of Service
          </Text>
          <Text className="text-text-secondary">
            By continuing, you agree to{' '}
            <Text className="text-primary underline">our terms</Text> if service
          </Text>

          <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-border mt-4">
            <Text className="text-text font-medium">Cancellation Policy</Text>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.primary}
            />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between py-4">
            <Text className="text-text font-medium">Gym Policy</Text>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.primary}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Payment Section */}
      <SafeAreaView
        edges={['bottom']}
        className="bg-gray-50 border-t border-border"
      >
        <View className="px-4 py-4">
          <View className="flex-row items-center justify-between mb-3">
            <View className="flex-row items-center">
              <Text className="text-text-secondary">Pay Using</Text>
            </View>
            <TouchableOpacity className="flex-row items-center">
              <View className="w-10 h-6 bg-blue-100 rounded items-center justify-center mr-2">
                <Text className="text-xs font-bold text-blue-800">AXIS</Text>
              </View>
              <Text className="text-text font-medium">Axis Bank- 9999</Text>
              <Ionicons
                name="chevron-down"
                size={16}
                color={colors.text}
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>
          </View>
          <Button
            title={`Pay ₹${total}`}
            onPress={handlePay}
            fullWidth
            size="lg"
          />
        </View>
      </SafeAreaView>
    </SafeAreaView>
  );
}
