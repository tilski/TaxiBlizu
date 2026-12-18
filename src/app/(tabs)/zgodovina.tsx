import { router } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { Loading } from '@/components/Loading';
import { RideCard } from '@/components/RideCard';
import { Screen } from '@/components/Screen';
import { colors, fontSize } from '@/constants/theme';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/context/ToastContext';
import { confirmAction } from '@/utils/confirm';
import { formatPrice } from '@/utils/format';

// Zgodovina voženj — podatki se berejo iz lokalnega pomnilnika.
export default function RideHistoryScreen() {
  const { isLoaded, rides, clearRides } = useAppData();
  const showToast = useToast();

  if (!isLoaded) return <Loading />;

  if (rides.length === 0) {
    return (
      <Screen>
        <EmptyState
          icon="time-outline"
          title="Še nimaš nobene vožnje"
          message="Ko naročiš taksi, se vožnja shrani sem — tudi če aplikacijo zapreš."
          action={<Button title="Naroči prvo vožnjo" onPress={() => router.navigate('/naroci')} />}
        />
      </Screen>
    );
  }

  const total = rides.filter((r) => r.status === 'zakljuceno').reduce((sum, r) => sum + r.price, 0);

  async function handleClear() {
    const ok = await confirmAction('Počisti zgodovino', 'Vse vožnje bodo izbrisane. Tega ni mogoče razveljaviti.', 'Počisti');
    if (!ok) return;
    showToast((await clearRides()) ? 'Zgodovina je počiščena.' : 'Brisanje ni uspelo.', 'info');
  }

  return (
    <Screen>
      <Text style={styles.summary}>
        Voženj: {rides.length} · Porabljeno (zaključene): {formatPrice(total)}
      </Text>
      {rides.map((ride) => (
        <RideCard key={ride.id} ride={ride} onPress={() => router.push({ pathname: '/voznja/[id]', params: { id: ride.id } })} />
      ))}
      <Button title="Počisti zgodovino" variant="danger" onPress={handleClear} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { fontSize: fontSize.body, color: colors.textMuted },
});
