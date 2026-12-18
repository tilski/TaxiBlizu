import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';

export function Loading() {
  return (
    <View style={styles.wrap} accessibilityLabel="Nalaganje">
      <ActivityIndicator size="large" color={colors.primaryDark} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
});
