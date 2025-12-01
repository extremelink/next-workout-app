import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Button, Input } from '../../components/ui';
import { useAuthStore } from '../../stores';
import { supabase } from '../../lib/supabase';
import { colors } from '../../constants';

const genderOptions = ['Male', 'Female', 'Other'];

export default function ProfileScreen() {
  const { user, setUser, logout } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [gender, setGender] = useState(user?.gender || '');
  const [dob, setDob] = useState(user?.dob || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const updates = {
        name,
        email,
        gender: gender.toLowerCase() as 'male' | 'female' | 'other',
        dob,
        updated_at: new Date().toISOString(),
      };

      if (user?.id) {
        const { data, error } = await supabase
          .from('users')
          .update(updates)
          .eq('id', user.id)
          .select()
          .single();

        if (error) throw error;
        if (data) setUser(data);
      }

      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      // For demo, just update local state
      setUser({
        ...user!,
        name,
        email,
        gender: gender.toLowerCase() as 'male' | 'female' | 'other',
        dob,
      });
      setIsEditing(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await supabase.auth.signOut();
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
        <Text className="text-lg font-semibold text-text">Profile</Text>
        {!isEditing && (
          <TouchableOpacity onPress={() => setIsEditing(true)}>
            <Ionicons name="pencil" size={22} color={colors.primary} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 py-6">
          {/* Avatar */}
          <View className="items-center mb-6">
            <View className="relative">
              <View className="w-28 h-28 bg-gray-200 rounded-full overflow-hidden">
                {user?.avatar_url ? (
                  <Image
                    source={{ uri: user.avatar_url }}
                    className="w-full h-full"
                    contentFit="cover"
                  />
                ) : (
                  <View className="w-full h-full items-center justify-center">
                    <Ionicons
                      name="person"
                      size={48}
                      color={colors.textSecondary}
                    />
                  </View>
                )}
              </View>
              {isEditing && (
                <TouchableOpacity className="absolute bottom-0 right-0 w-10 h-10 bg-primary rounded-full items-center justify-center border-2 border-white">
                  <Ionicons name="camera" size={18} color="white" />
                </TouchableOpacity>
              )}
            </View>
            {isEditing && (
              <TouchableOpacity className="mt-3">
                <Text className="text-primary font-medium">Upload Photo</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Form Fields */}
          <View className="space-y-4">
            {/* Name */}
            <View className="mb-4">
              <Text className="text-text font-medium mb-2">Name</Text>
              <View className="border-2 border-primary rounded-xl px-4 py-3">
                <TextInput
                  className="text-base text-text"
                  value={name}
                  onChangeText={setName}
                  editable={isEditing}
                  placeholder="Enter your name"
                  placeholderTextColor={colors.textSecondary}
                />
              </View>
            </View>

            {/* Gender */}
            <View className="mb-4">
              <Text className="text-text font-medium mb-2">Gender</Text>
              {isEditing ? (
                <View className="flex-row gap-3">
                  {genderOptions.map((option) => (
                    <TouchableOpacity
                      key={option}
                      onPress={() => setGender(option)}
                      className={`flex-1 py-3 rounded-xl border-2 ${
                        gender.toLowerCase() === option.toLowerCase()
                          ? 'bg-primary border-primary'
                          : 'border-primary'
                      }`}
                    >
                      <Text
                        className={`text-center font-medium ${
                          gender.toLowerCase() === option.toLowerCase()
                            ? 'text-white'
                            : 'text-primary'
                        }`}
                      >
                        {option}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ) : (
                <View className="border-2 border-primary rounded-xl px-4 py-3 flex-row items-center justify-between">
                  <Text className="text-base text-text">
                    {gender || 'Not specified'}
                  </Text>
                  <Ionicons
                    name="chevron-down"
                    size={20}
                    color={colors.textSecondary}
                  />
                </View>
              )}
            </View>

            {/* Date of Birth */}
            <View className="mb-4">
              <Text className="text-text font-medium mb-2">Date of Birth</Text>
              <View className="border-2 border-primary rounded-xl px-4 py-3 flex-row items-center justify-between">
                <TextInput
                  className="flex-1 text-base text-text"
                  value={dob}
                  onChangeText={setDob}
                  editable={isEditing}
                  placeholder="DD/MM/YYYY"
                  placeholderTextColor={colors.textSecondary}
                />
                <Ionicons
                  name="chevron-down"
                  size={20}
                  color={colors.textSecondary}
                />
              </View>
            </View>

            {/* Phone Number */}
            <View className="mb-4">
              <Text className="text-text font-medium mb-2">Phone Number</Text>
              <View className="border-2 border-primary rounded-xl px-4 py-3 bg-gray-50">
                <Text className="text-base text-text-secondary">
                  {user?.phone || '+91 XXXXXXXXXX'}
                </Text>
              </View>
            </View>

            {/* Email */}
            <View className="mb-4">
              <Text className="text-text font-medium mb-2">Email</Text>
              <View className="border-2 border-primary rounded-xl px-4 py-3">
                <TextInput
                  className="text-base text-text"
                  value={email}
                  onChangeText={setEmail}
                  editable={isEditing}
                  placeholder="Enter your email"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>
          </View>

          {/* Save Button */}
          {isEditing && (
            <View className="mt-6">
              <Button
                title="Save"
                onPress={handleSave}
                isLoading={isLoading}
                fullWidth
                size="lg"
              />
              <Button
                title="Cancel"
                onPress={() => setIsEditing(false)}
                variant="outline"
                fullWidth
                size="lg"
                className="mt-3"
              />
            </View>
          )}

          {/* Logout Button */}
          {!isEditing && (
            <TouchableOpacity
              onPress={handleLogout}
              className="flex-row items-center justify-center py-4 mt-6 border border-error rounded-xl"
            >
              <Ionicons name="log-out-outline" size={22} color={colors.error} />
              <Text className="text-error font-semibold ml-2">Logout</Text>
            </TouchableOpacity>
          )}

          {/* Bottom Padding */}
          <View className="h-6" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
