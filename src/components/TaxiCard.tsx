import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { colors, fontSize, fontWeight, spacing } from '@/constants/theme';
import type { Taxi } from '@/types';
import { formatDistance, formatPrice } from '@/utils/format';

export function TaxiCard({ taxi, onPress }: { taxi: Taxi; onPress: () => void }) {
  return (
    <Card onPress={onPress} accessibilityLabel={`${taxi.company}, ${formatDistance(taxi.distanceKm)} stran`}>
      <View style={styles.header}>
        <View style={styles.icon}>
          <Ionicons name="car-sport" size={26} color={colors.onPrimary} />
        </View>
        <View style={styles.titleWrap}>
          <Text style={styles.company}>{taxi.company}</Text>
          <Text style={styles.sub}>
            {taxi.car} · {taxi.seats} sedežev
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={22} color={colors.textMuted} />
      </View>
      <View style={styles.meta}>
        <Text style={styles.metaItem}>📍 {formatDistance(taxi.distanceKm)}</Text>
        <Text style={styles.metaItem}>⏱ {taxi.available ? `${taxi.etaMin} min` : 'zaseden'}</Text>
        <Text style={styles.metaItem}>★ {taxi.rating.toFixed(1)}</Text>
        <Text style={styles.metaItem}>{formatPrice(taxi.pricePerKm)}/km</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: { flex: 1 },
  company: { fontSize: fontSize.large, fontWeight: fontWeight.bold, color: colors.text },
  sub: { fontSize: fontSize.small, color: colors.textMuted },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  metaItem: { fontSize: fontSize.body, color: colors.text },
});
