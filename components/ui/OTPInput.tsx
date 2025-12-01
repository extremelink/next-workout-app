import React, { useRef, useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  autoFocus?: boolean;
}

export function OTPInput({
  length = 6,
  value,
  onChange,
  autoFocus = true,
}: OTPInputProps) {
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [focusedIndex, setFocusedIndex] = useState(0);

  const handleChange = (text: string, index: number) => {
    const newValue = value.split('');
    newValue[index] = text;
    const joined = newValue.join('').slice(0, length);
    onChange(joined);

    // Move to next input
    if (text && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePress = (index: number) => {
    inputRefs.current[index]?.focus();
  };

  return (
    <View className="flex-row justify-center gap-2">
      {Array.from({ length }).map((_, index) => (
        <Pressable
          key={index}
          onPress={() => handlePress(index)}
        >
          <TextInput
            ref={(ref) => (inputRefs.current[index] = ref)}
            className={`
              w-12 h-14 text-center text-xl font-bold
              border-2 rounded-lg
              ${focusedIndex === index ? 'border-primary' : 'border-primary/50'}
              ${value[index] ? 'bg-primary-light' : 'bg-white'}
            `}
            value={value[index] || ''}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
            onFocus={() => setFocusedIndex(index)}
            keyboardType="number-pad"
            maxLength={1}
            autoFocus={autoFocus && index === 0}
            selectTextOnFocus
          />
        </Pressable>
      ))}
    </View>
  );
}
