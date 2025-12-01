import { useState } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Button, Input } from '../../components/ui';
import { COUNTRY_CODE, APP_NAME } from '../../constants';
import { supabase, isAuthDemoMode } from '../../lib/supabase';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const validatePhone = (number: string) => {
    const cleaned = number.replace(/\D/g, '');
    return cleaned.length === 10;
  };

  const handleContinue = async () => {
    setError('');

    if (!validatePhone(phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setIsLoading(true);

    try {
      const fullPhone = `${COUNTRY_CODE}${phone}`;

      if (!isAuthDemoMode) {
        const { error: signInError } = await supabase.auth.signInWithOtp({
          phone: fullPhone,
        });

        if (signInError) {
          console.log('OTP Error:', signInError);
        }
      }

      // Navigate to OTP screen (works in demo mode too)
      router.push({
        pathname: '/(auth)/otp',
        params: { phone: fullPhone },
      });
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 px-6">
            {/* Header */}
            <View className="items-center mt-8 mb-6">
              <View className="w-16 h-16 bg-primary-light rounded-full items-center justify-center mb-4">
                <Text className="text-3xl">🏋️</Text>
              </View>
              <Text className="text-2xl font-bold text-text">{APP_NAME}</Text>
            </View>

            {/* Illustration Placeholder */}
            <View className="h-56 bg-gray-100 rounded-2xl mb-8 items-center justify-center">
              <Text className="text-6xl">💪</Text>
              <Text className="text-text-secondary mt-2">
                Book gyms by the hour
              </Text>
            </View>

            {/* Phone Input */}
            <View className="mb-6">
              <Text className="text-text font-medium mb-2">Phone Number</Text>
              <View className="flex-row gap-3">
                <View className="border-2 border-primary rounded-xl px-4 py-3 justify-center">
                  <Text className="text-base text-text">{COUNTRY_CODE}</Text>
                </View>
                <View className="flex-1">
                  <Input
                    placeholder="9001891078"
                    value={phone}
                    onChangeText={(text) => {
                      setPhone(text.replace(/\D/g, '').slice(0, 10));
                      setError('');
                    }}
                    keyboardType="phone-pad"
                    maxLength={10}
                    error={error}
                  />
                </View>
              </View>
            </View>

            {/* Continue Button */}
            <Button
              title="Continue"
              onPress={handleContinue}
              isLoading={isLoading}
              fullWidth
              size="lg"
            />

            {/* Terms */}
            <Text className="text-center text-text-secondary text-sm mt-6">
              By continuing, you agree to our{' '}
              <Text className="text-primary">Terms of Service</Text> and{' '}
              <Text className="text-primary">Privacy Policy</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
