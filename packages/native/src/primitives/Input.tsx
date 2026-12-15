import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useVibeNativeTheme } from '../provider/VibeNativeProvider';

export interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  error?: string;
  isAI?: boolean;
  secureTextEntry?: boolean;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  
  // M3 Expressive additions
  designSystem?: 'vibe' | 'm3';
  cornerStyle?: 'pill' | 'rounded' | 'sharp';
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  isAI = false,
  secureTextEntry = false,
  style,
  inputStyle,
  prefixIcon,
  suffixIcon,
  size = 'md',
  designSystem = 'vibe',
  cornerStyle,
}) => {
  const { colors, radius } = useVibeNativeTheme();
  const [isFocused, setIsFocused] = useState(false);

  // Border parameters
  let borderColor = colors.border;
  if (error) {
    borderColor = colors.destructive;
  } else if (isFocused) {
    borderColor = isAI ? colors.aiGlowColor : colors.primary;
  }

  // Dynamic Sizing based on size prop
  let height = 36;
  let paddingHorizontal = 14;
  let fontSize = 14;
  if (size === 'sm') {
    height = 32;
    paddingHorizontal = 10;
    fontSize = 12;
  } else if (size === 'lg') {
    height = 40;
    paddingHorizontal = 18;
    fontSize = 16;
  }

  const leftPadding = prefixIcon ? 36 : paddingHorizontal;
  const rightPadding = suffixIcon ? 36 : paddingHorizontal;

  // Resolve shape geometries dynamically
  const isM3 = designSystem === 'm3';
  const resolvedCornerStyle = cornerStyle || (isM3 ? 'rounded' : 'rounded');

  let borderRadius = 8;
  if (resolvedCornerStyle === 'pill') {
    borderRadius = 9999;
  } else if (resolvedCornerStyle === 'sharp') {
    borderRadius = 0;
  }

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={[styles.label, { color: colors.foreground }]}>
          {label}
        </Text>
      )}
      
      <View style={styles.inputWrapper}>
        {prefixIcon && (
          <View style={styles.iconPrefix}>
            {prefixIcon}
          </View>
        )}
        
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedForeground}
          secureTextEntry={secureTextEntry}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={[
            styles.input,
            {
              height,
              fontSize,
              color: colors.foreground,
              backgroundColor: isAI ? colors.card + 'a0' : colors.card, // Glassmorphic translucent in AI mode
              borderColor,
              borderRadius,
              paddingLeft: leftPadding,
              paddingRight: rightPadding,
            },
            isFocused && isAI && {
              shadowColor: colors.aiGlowColor,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.45,
              shadowRadius: 10,
              elevation: 5,
            },
            inputStyle,
          ]}
        />
        
        {suffixIcon && (
          <View style={styles.iconSuffix}>
            {suffixIcon}
          </View>
        )}
      </View>

      {error && (
        <Text style={[styles.error, { color: colors.destructive }]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  inputWrapper: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  input: {
    width: '100%',
    borderWidth: 1,
  },
  iconPrefix: {
    position: 'absolute',
    left: 12,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSuffix: {
    position: 'absolute',
    right: 12,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {
    fontSize: 12,
    marginTop: 4,
  },
});
