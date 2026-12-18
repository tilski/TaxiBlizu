import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { InfoRow } from '@/components/InfoRow';
import { Loading } from '@/components/Loading';
import { Screen } from '@/components/Screen';
import { StatusBadge } from '@/components/StatusBadge';
import { colors, fontSize, fontWeight } from '@/constants/theme';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/context/ToastContext';
import type { RideStatus } from '@/types';
import { confirmAction } from '@/utils/confirm';
import { formatDateTime, formatDistance, formatPrice } from '@/utils/format';
import { findTaxi } from '@/utils/taxis';

export default function RideDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isLoaded, rides, setRideStatus, deleteRide } = useAppData();
  const showToast = useToast();

  if (!isLoaded) return <Loading />;

  const ride = rides.find((r) => r.id === id);
  if (!ride) {
    return (
      <Screen>
        <EmptyState icon="alert-circle-outline" title="Vožnja ne obstaja" message="Morda je bila izbrisana." action={<Button title="Nazaj" onPress={() => router.back()} />} />
      </Screen>
    );
  }
  const taxi = findTaxi(ride.taxiId);
  const rideId = ride.id;

  async function changeStatus(status: RideStatus, message: string) {
    showToast((await setRideStatus(rideId, status)) ? message : 'Shranjevanje ni uspelo.', 'info');
  }

  async function handleDelete() {
    const ok = await confirmAction('Izbriši vožnjo', 'Vožnja bo odstranjena iz zgodovine.', 'Izbriši');
    if (!ok) return;
    if (await deleteRide(rideId)) {
      showToast('Vožnja je izbrisana.', 'info');
      router.back();
    } else {
      showToast('Brisanje ni uspelo.', 'error');
    }
  }

  return (
    <Screen>
      <StatusBadge status={ride.status} />
      <Text style={styles.price}>{formatPrice(ride.price)}</Text>
      <Card>
        <InfoRow label="Prevzem" value={ride.pickup} />
        <InfoRow label="Cilj" value={ride.destination} />
        <InfoRow label="Razdalja" value={formatDistance(ride.distanceKm)} />
        <InfoRow label="Taksi" value={taxi ? `${taxi.company} (${taxi.driver})` : 'neznan'} />
        <InfoRow label="Naročeno" value={formatDateTime(ride.createdAt)} />
        {ride.note ? <InfoRow label="Opomba" value={ride.note} /> : null}
      </Card>
      {ride.status === 'naroceno' && (
        <>
          <Button title="Vožnja je zaključena" onPress={() => changeStatus('zakljuceno', 'Vožnja je zaključena. Hvala!')} />
          <Button title="Prekliči vožnjo" variant="secondary" onPress={() => changeStatus('preklicano', 'Vožnja je preklicana.')} />
        </>
      )}
      <Button title="Izbriši iz zgodovine" variant="danger" onPress={handleDelete} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  price: { fontSize: fontSize.heading, fontWeight: fontWeight.bold, color: colors.text },
});
