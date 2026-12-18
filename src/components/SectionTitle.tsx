import { StyleSheet, Text } from 'react-native';

import { colors, fontSize, fontWeight } from '@/constants/theme';

export function SectionTitle({ children }: { children: string }) {
  return (
    <Text style={styles.title} accessibilityRole="header">
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.title, fontWeight: fontWeight.bold, color: colors.text },
});
