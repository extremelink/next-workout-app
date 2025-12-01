import React, { forwardRef } from 'react';
import { View, TextInput, Text, TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const Input = forwardRef<TextInput, InputProps>(
  ({ label, error, leftElement, rightElement, className, ...props }, ref) => {
    return (
      <View className="w-full">
        {label && (
          <Text className="text-text font-medium mb-2">{label}</Text>
        )}
        <View
          className={`
            flex-row items-center
            border-2 rounded-xl px-4 py-3
            ${error ? 'border-error' : 'border-primary'}
            ${className || ''}
          `}
        >
          {leftElement && <View className="mr-2">{leftElement}</View>}
          <TextInput
            ref={ref}
            className="flex-1 text-base text-text"
            placeholderTextColor="#9CA3AF"
            {...props}
          />
          {rightElement && <View className="ml-2">{rightElement}</View>}
        </View>
        {error && (
          <Text className="text-error text-sm mt-1">{error}</Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';
