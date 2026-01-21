import * as React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type AppButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
};

export default function AppButton({ title, onPress, disabled = false }: AppButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginVertical: 8,
  },
  disabled: {
    backgroundColor: '#A0A0A0',
  },
  text: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },
});
