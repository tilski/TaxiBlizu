import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/Chip';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { TaxiCard } from '@/components/TaxiCard';
import { colors, fontSize, spacing } from '@/constants/theme';
import { TEST_TAXIS } from '@/data/taxis';
import { sortTaxisByDistance } from '@/utils/taxis';

// Funkcionalnost 1: seznam taksijev v bližini, razvrščen po oddaljenosti.
export default function NearbyTaxisScreen() {
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const taxis = useMemo(() => {
    const sorted = sortTaxisByDistance(TEST_TAXIS);
    return onlyAvailable ? sorted.filter((t) => t.available) : sorted;
  }, [onlyAvailable]);

  return (
    <Screen>
      <Text style={styles.intro}>Taksiji so razvrščeni od najbližjega. Tapni taksi za podrobnosti in naročilo.</Text>
      <View style={styles.filters}>
        <Chip label="Vsi" selected={!onlyAvailable} onPress={() => setOnlyAvailable(false)} />
        <Chip label="Samo prosti" selected={onlyAvailable} onPress={() => setOnlyAvailable(true)} />
      </View>
      {taxis.length === 0 ? (
        <EmptyState icon="car-outline" title="Ni prostih taksijev" message="Trenutno v bližini ni prostega taksija. Poskusi čez nekaj minut." />
      ) : (
        taxis.map((taxi) => (
          <TaxiCard key={taxi.id} taxi={taxi} onPress={() => router.push({ pathname: '/taksi/[id]', params: { id: taxi.id } })} />
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { fontSize: fontSize.body, color: colors.textMuted },
  filters: { flexDirection: 'row', gap: spacing.sm },
});
