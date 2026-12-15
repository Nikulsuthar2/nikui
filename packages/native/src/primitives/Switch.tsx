import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { useVibeNativeTheme } from '../provider/VibeNativeProvider';

export interface SwitchProps {
  label?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  isAI?: boolean;
  disabled?: boolean;
  
  // M3 Expressive additions
  designSystem?: 'vibe' | 'm3';
  cornerStyle?: 'pill' | 'rounded' | 'sharp';
}

export const Switch: React.FC<SwitchProps> = ({
  label,
  checked = false,
  onCheckedChange,
  isAI = false,
  disabled = false,
  designSystem = 'vibe',
  cornerStyle,
}) => {
  const { colors } = useVibeNativeTheme();

  const handlePress = () => {
    if (!disabled && onCheckedChange) {
      onCheckedChange(!checked);
    }
  };

  const activeColor = isAI ? colors.aiGlowColor : colors.primary;
  const trackBgColor = checked ? activeColor : colors.secondary;
  
  const thumbBgColor = checked 
    ? (isAI ? '#ffffff' : colors.primaryForeground) 
    : '#ffffff';

  // Resolve shape geometries dynamically
  const isM3 = designSystem === 'm3';
  const resolvedCornerStyle = cornerStyle || (isM3 ? 'pill' : 'pill'); // default to pill shape

  let trackBorderRadius = 12;
  let thumbBorderRadius = 9;
  if (resolvedCornerStyle === 'rounded') {
    trackBorderRadius = 6;
    thumbBorderRadius = 4;
  } else if (resolvedCornerStyle === 'sharp') {
    trackBorderRadius = 0;
    thumbBorderRadius = 0;
  }

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={disabled}
      onPress={handlePress}
      style={styles.container}
    >
      <View
        style={[
          styles.track,
          {
            backgroundColor: trackBgColor,
            borderColor: checked ? 'transparent' : colors.border,
            borderWidth: checked ? 0 : 1,
            borderRadius: trackBorderRadius,
          },
          checked && isAI && {
            shadowColor: colors.aiGlowColor,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.4,
            shadowRadius: 6,
            elevation: 3,
          },
        ]}
      >
        <View
          style={[
            styles.thumb,
            {
              transform: [{ translateX: checked ? 20 : 0 }],
              backgroundColor: thumbBgColor,
              borderRadius: thumbBorderRadius,
            },
          ]}
        />
      </View>

      {label && (
        <Text style={[styles.label, { color: colors.foreground }]}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  track: {
    width: 44,
    height: 24,
    borderRadius: 12,
    padding: 2,
    justifyContent: 'center',
  },
  thumb: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  label: {
    marginLeft: 10,
    fontSize: 15,
  },
});
