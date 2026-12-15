import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useVibeNativeTheme } from '../provider/VibeNativeProvider';

export interface CardProps {
  children?: React.ReactNode;
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  isAI?: boolean;
  style?: ViewStyle;
}

export const Card: React.FC<CardProps> = ({
  children,
  title,
  description,
  footer,
  isAI = false,
  style,
}) => {
  const { colors, radius } = useVibeNativeTheme();

  const borderRadius = radius.lg === '12px' ? 12 : 12;
  const borderColor = isAI ? colors.aiGlowColor + '50' : colors.border;
  const borderWidth = isAI ? 1.5 : 1;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor,
          borderWidth,
          borderRadius,
        },
        isAI && {
          shadowColor: colors.aiGlowColor,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.15,
          shadowRadius: 12,
          elevation: 5,
        },
        style,
      ]}
    >
      {(title || description) && (
        <View style={styles.header}>
          {title && (
            <Text style={[styles.title, { color: colors.foreground }]}>
              {title}
            </Text>
          )}
          {description && (
            <Text style={[styles.description, { color: colors.mutedForeground }]}>
              {description}
            </Text>
          )}
        </View>
      )}

      <View style={styles.content}>
        {children}
      </View>

      {footer && (
        <View style={[styles.footer, { borderTopColor: colors.border }]}>
          {footer}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 16,
  },
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    fontSize: 13,
    marginTop: 2,
  },
  content: {
    width: '100%',
  },
  footer: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
});
