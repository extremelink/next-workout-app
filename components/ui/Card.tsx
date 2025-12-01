import React from 'react';
import { View, TouchableOpacity, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'elevated';
}

export function Card({
  children,
  onPress,
  variant = 'default',
  className,
  ...props
}: CardProps) {
  const baseStyles = 'bg-white rounded-xl overflow-hidden';
  const variantStyles = {
    default: 'border border-border',
    elevated: 'shadow-md shadow-black/10',
  };

  const Wrapper = onPress ? TouchableOpacity : View;

  return (
    <Wrapper
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      className={`${baseStyles} ${variantStyles[variant]} ${className || ''}`}
      {...props}
    >
      {children}
    </Wrapper>
  );
}
