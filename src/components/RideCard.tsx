import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { StatusBadge } from '@/components/StatusBadge';
import { colors, fontSize, fontWeight, spacing } from '@/constants/theme';
import type { Ride } from '@/types';
import { formatDateTime, formatPrice } from '@/utils/format';

export function RideCard({ ride, onPress }: { ride: Ride; onPress: () => void }) {
  return (
    <Card onPress={onPress} accessibilityLabel={`Vožnja do ${ride.destination}`}>
      <View style={styles.top}>
        <Text style={styles.date}>{formatDateTime(ride.createdAt)}</Text>
        <StatusBadge status={ride.status} />
      </View>
      <Text style={styles.route} numberOfLines={1}>
        {ride.pickup}
      </Text>
      <Text style={styles.arrow}>↓</Text>
      <Text style={styles.route} numberOfLines={1}>
        {ride.destination}
      </Text>
      <Text style={styles.price}>{formatPrice(ride.price)}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  date: { fontSize: fontSize.small, color: colors.textMuted },
  route: { fontSize: fontSize.body, color: colors.text, fontWeight: fontWeight.medium },
  arrow: { fontSize: fontSize.body, color: colors.textMuted },
  price: { fontSize: fontSize.large, fontWeight: fontWeight.bold, color: colors.text, alignSelf: 'flex-end' },
});
