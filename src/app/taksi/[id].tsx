import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { InfoRow } from '@/components/InfoRow';
import { Screen } from '@/components/Screen';
import { colors, fontSize, fontWeight } from '@/constants/theme';
import { formatDistance, formatPrice } from '@/utils/format';
import { findTaxi } from '@/utils/taxis';

export default function TaxiDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const taxi = findTaxi(id);

  if (!taxi) {
    return (
      <Screen>
        <EmptyState icon="alert-circle-outline" title="Taksi ne obstaja" message="Ta taksi ni več na voljo." action={<Button title="Nazaj" onPress={() => router.back()} />} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Text style={styles.title}>{taxi.company}</Text>
      <Text style={[styles.status, { color: taxi.available ? colors.success : colors.danger }]}>
        {taxi.available ? `● Prost — prispe v ~${taxi.etaMin} min` : '● Trenutno zaseden'}
      </Text>
      <Card>
        <InfoRow label="Voznik" value={taxi.driver} />
        <InfoRow label="Vozilo" value={taxi.car} />
        <InfoRow label="Število sedežev" value={String(taxi.seats)} />
        <InfoRow label="Ocena" value={`★ ${taxi.rating.toFixed(1)} / 5`} />
        <InfoRow label="Oddaljenost" value={formatDistance(taxi.distanceKm)} />
        <InfoRow label="Startnina" value={formatPrice(taxi.startPrice)} />
        <InfoRow label="Cena na km" value={formatPrice(taxi.pricePerKm)} />
      </Card>
      <Button
        title={taxi.available ? 'Naroči ta taksi' : 'Taksi je zaseden'}
        disabled={!taxi.available}
        onPress={() => router.navigate({ pathname: '/naroci', params: { taxiId: taxi.id } })}
      />
      <Button title="Nazaj na seznam" variant="secondary" onPress={() => router.back()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.heading, fontWeight: fontWeight.bold, color: colors.text },
  status: { fontSize: fontSize.body, fontWeight: fontWeight.medium },
});
