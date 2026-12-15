import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { useVibeNativeTheme } from '../provider/VibeNativeProvider';

export interface CheckboxProps {
  label?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  isAI?: boolean;
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked = false,
  onCheckedChange,
  isAI = false,
  disabled = false,
}) => {
  const { colors, radius } = useVibeNativeTheme();

  const handlePress = () => {
    if (!disabled && onCheckedChange) {
      onCheckedChange(!checked);
    }
  };

  const borderRadius = radius.sm === '4px' ? 4 : 4;
  const activeColor = isAI ? colors.aiGlowColor : colors.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={disabled}
      onPress={handlePress}
      style={styles.container}
    >
      <View
        style={[
          styles.checkbox,
          {
            borderColor: checked ? activeColor : colors.border,
            backgroundColor: checked ? activeColor : colors.card,
            borderRadius,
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
        {checked && (
          <View style={styles.checkInner}>
            {/* Simple vector check mark using views */}
            <View style={[styles.checkStem, { backgroundColor: colors.primaryForeground }]} />
            <View style={[styles.checkKick, { backgroundColor: colors.primaryForeground }]} />
          </View>
        )}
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
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkInner: {
    width: 14,
    height: 14,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkStem: {
    position: 'absolute',
    width: 2,
    height: 10,
    transform: [{ rotate: '45deg' }],
    left: 7,
    top: 1,
  },
  checkKick: {
    position: 'absolute',
    width: 5,
    height: 2,
    left: 2,
    top: 8,
    transform: [{ rotate: '45deg' }],
  },
  label: {
    marginLeft: 10,
    fontSize: 15,
  },
});
