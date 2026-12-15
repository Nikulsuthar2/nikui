import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useVibeNativeTheme } from '../provider/VibeNativeProvider';

export interface BadgeProps {
  children: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'destructive' | 'ai';
  isPulse?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  isPulse = false,
}) => {
  const { colors } = useVibeNativeTheme();

  let backgroundColor = 'rgba(0,0,0,0.05)';
  let textColor = '#333333';
  let borderColor = 'transparent';

  if (variant === 'primary') {
    backgroundColor = colors.primary + '20'; // 12% alpha approximation
    textColor = colors.primary;
    borderColor = colors.primary + '30';
  } else if (variant === 'secondary') {
    backgroundColor = colors.secondary;
    textColor = colors.secondaryForeground;
    borderColor = colors.border;
  } else if (variant === 'outline') {
    backgroundColor = 'transparent';
    textColor = colors.foreground;
    borderColor = colors.border;
  } else if (variant === 'destructive') {
    backgroundColor = colors.destructive + '20';
    textColor = colors.destructive;
    borderColor = colors.destructive + '30';
  } else if (variant === 'ai') {
    backgroundColor = colors.aiGradientStart + '20';
    textColor = colors.aiGlowColor;
    borderColor = colors.aiGlowColor + '50';
  }

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor,
          borderColor,
          borderWidth: 1,
        },
      ]}
    >
      {isPulse && (
        <View style={[styles.pulseDot, { backgroundColor: textColor }]} />
      )}
      <Text style={[styles.text, { color: textColor }]}>
        {children.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
});
