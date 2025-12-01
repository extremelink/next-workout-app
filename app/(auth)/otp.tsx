import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, OTPInput } from '../../components/ui';
import { supabase, isAuthDemoMode } from '../../lib/supabase';
import { useAuthStore } from '../../stores';

export default function OTPScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(30);
  const { setUser } = useAuthStore();

  useEffect(() => {
    const timer = setInterval(() => {
      setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleVerify = async () => {
    if (otp.length !== 6) {
      setError('Please enter the complete OTP');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Demo mode - skip actual verification
      if (isAuthDemoMode) {
        const mockUser = {
          id: 'demo-user-id',
          phone: phone!,
          name: 'Demo User',
          email: null,
          gender: null,
          dob: null,
          avatar_url: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setUser(mockUser as any);
        router.replace('/(tabs)');
        return;
      }

      // Real Supabase verification
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        phone: phone!,
        token: otp,
        type: 'sms',
      });

      if (verifyError) {
        setError('Invalid OTP. Please try again.');
        return;
      }

      if (data.user) {
        const { data: existingUser } = await supabase
          .from('users')
          .select('*')
          .eq('id', data.user.id)
          .single();

        if (!existingUser) {
          const { data: newUser } = await supabase
            .from('users')
            .insert({
              id: data.user.id,
              phone: phone!,
            })
            .select()
            .single();
          setUser(newUser);
        } else {
          setUser(existingUser);
        }
        router.replace('/(tabs)');
      }
    } catch (err) {
      setError('Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;

    try {
      if (!isAuthDemoMode) {
        await supabase.auth.signInWithOtp({
          phone: phone!,
        });
      }
      setResendTimer(30);
    } catch (err) {
      setError('Failed to resend OTP');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 px-6">
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center mt-2"
          >
            <Ionicons name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>

          {/* Title */}
          <View className="mt-8 mb-10">
            <Text className="text-2xl font-bold text-text mb-2">Enter OTP</Text>
            <Text className="text-text-secondary">
              OTP sent on {phone}
            </Text>
          </View>

          {/* OTP Input */}
          <View className="mb-8">
            <OTPInput
              length={6}
              value={otp}
              onChange={(value) => {
                setOtp(value);
                setError('');
              }}
            />
            {error && (
              <Text className="text-error text-center mt-4">{error}</Text>
            )}
          </View>

          {/* Resend */}
          <View className="flex-row justify-center items-center mb-8">
            <Text className="text-text-secondary">Didn't receive OTP? </Text>
            <TouchableOpacity
              onPress={handleResend}
              disabled={resendTimer > 0}
            >
              <Text
                className={`font-semibold ${
                  resendTimer > 0 ? 'text-text-secondary' : 'text-primary'
                }`}
              >
                {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Verify Button */}
          <Button
            title="Verify"
            onPress={handleVerify}
            isLoading={isLoading}
            fullWidth
            size="lg"
            disabled={otp.length !== 6}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
