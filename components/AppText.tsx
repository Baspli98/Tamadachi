import * as React from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';

type AppTextProps = {
  children: React.ReactNode;
  variant?: 'title' | 'subtitle' | 'body';
  style?: TextStyle;
};

export default function AppText({ children, variant = 'body', style }: AppTextProps) {
  return (
    <Text style={[styles.base, styles[variant], style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    color: '#333',
    fontFamily: 'System',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 12,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'left',
  },
});
