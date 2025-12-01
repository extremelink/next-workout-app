import { Stack } from 'expo-router';

export default function BookingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#FFFFFF' },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="select-type" />
      <Stack.Screen name="self-training" />
      <Stack.Screen name="personal-training" />
      <Stack.Screen name="trainer/[id]" />
      <Stack.Screen name="cart" />
      <Stack.Screen name="confirmation" />
    </Stack>
  );
}
