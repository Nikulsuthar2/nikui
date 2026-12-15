import React, { useRef } from 'react';
import { Animated, Pressable, Text, StyleSheet, ActivityIndicator, View, ViewStyle, TextStyle } from 'react-native';
import { useVibeNativeTheme } from '../provider/VibeNativeProvider';

export interface ButtonProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ai' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  
  // M3 Expressive additions
  designSystem?: 'vibe' | 'm3';
  cornerStyle?: 'pill' | 'rounded' | 'sharp';
  activeEffect?: 'ripple' | 'translate' | 'scale' | 'none';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled = false,
  onPress,
  style,
  textStyle,
  designSystem = 'vibe',
  cornerStyle,
  activeEffect,
}) => {
  const { colors, radius } = useVibeNativeTheme();
  
  // Elastic spring scale animation reference
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Dynamic style parameters
  let backgroundColor = colors.primary;
  let textColor = colors.primaryForeground;
  let borderColor = 'transparent';
  let borderWidth = 0;

  if (variant === 'secondary') {
    backgroundColor = colors.secondary;
    textColor = colors.secondaryForeground;
    borderColor = colors.border;
    borderWidth = 1;
  } else if (variant === 'outline') {
    backgroundColor = 'transparent';
    textColor = colors.foreground;
    borderColor = colors.border;
    borderWidth = 1;
  } else if (variant === 'ai') {
    backgroundColor = colors.aiGradientStart;
    textColor = '#ffffff';
  } else if (variant === 'ghost') {
    backgroundColor = 'transparent';
    textColor = colors.foreground;
    borderColor = 'transparent';
    borderWidth = 0;
  }

  const isIconOnly = !children && (!!leftIcon || !!rightIcon);

  // Sizing definitions (Symmetric, thin modernist paddings)
  let paddingVertical = 8;
  let paddingHorizontal = 14;
  let fontSize = 15;
  let width: number | undefined = undefined;
  let height: number | undefined = undefined;

  if (size === 'sm') {
    paddingVertical = 6;
    paddingHorizontal = 10;
    fontSize = 13;
    if (isIconOnly) {
      width = 32;
      height = 32;
      paddingVertical = 0;
      paddingHorizontal = 0;
    }
  } else if (size === 'lg') {
    paddingVertical = 10;
    paddingHorizontal = 18;
    fontSize = 17;
    if (isIconOnly) {
      width = 40;
      height = 40;
      paddingVertical = 0;
      paddingHorizontal = 0;
    }
  } else {
    if (isIconOnly) {
      width = 36;
      height = 36;
      paddingVertical = 0;
      paddingHorizontal = 0;
    }
  }

  // Corner style resolution
  const isM3 = designSystem === 'm3';
  const resolvedCornerStyle = cornerStyle || (isM3 ? 'pill' : 'rounded');
  const resolvedActiveEffect = activeEffect || (isM3 ? 'scale' : 'translate'); // Mobile default: M3 squishy scale

  let borderRadius = 8;
  if (resolvedCornerStyle === 'pill') {
    borderRadius = 9999;
  } else if (resolvedCornerStyle === 'sharp') {
    borderRadius = 0;
  }

  // Animated press controllers
  const handlePressIn = () => {
    if (resolvedActiveEffect === 'scale') {
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
        friction: 5,
        tension: 100,
      }).start();
    } else if (resolvedActiveEffect === 'translate') {
      Animated.timing(scaleAnim, {
        toValue: 0.98,
        duration: 100,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1.0,
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();
  };

  return (
    <Pressable
      disabled={disabled || isLoading}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={{ width, height }}
    >
      <Animated.View
        style={[
          styles.button,
          {
            backgroundColor,
            borderColor,
            borderWidth,
            paddingVertical,
            paddingHorizontal,
            borderRadius,
            width: width ? '100%' : undefined,
            height: height ? '100%' : undefined,
            opacity: disabled || isLoading ? 0.6 : 1,
            transform: [{ scale: scaleAnim }],
          },
          variant === 'ai' && {
            shadowColor: colors.aiGlowColor,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.4,
            shadowRadius: 10,
            elevation: 5,
          },
          style,
        ]}
      >
        {isLoading && isIconOnly && (
          <ActivityIndicator size="small" color={textColor} />
        )}
        {!isIconOnly && (
          <View style={styles.content}>
            {isLoading ? (
              <ActivityIndicator size="small" color={textColor} style={{ marginRight: 8 }} />
            ) : (
              leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>
            )}
            {children && (
              <Text style={[styles.text, { color: textColor, fontSize }, textStyle]}>
                {children}
              </Text>
            )}
            {!isLoading && rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '500',
    textAlign: 'center',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});
