import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Loading } from '@/components/Loading';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { TextField } from '@/components/TextField';
import { colors, fontSize, fontWeight, spacing } from '@/constants/theme';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/context/ToastContext';
import { TEST_TAXIS } from '@/data/taxis';
import type { FavoriteAddress } from '@/types';
import { estimatePrice, formatPrice } from '@/utils/format';
import { sortTaxisByDistance } from '@/utils/taxis';
import { parseDistance, validateAddress, validateNote } from '@/utils/validation';

type FormErrors = { pickup?: string | null; destination?: string | null; distance?: string | null; note?: string | null };

const AVAILABLE_TAXIS = sortTaxisByDistance(TEST_TAXIS).filter((t) => t.available);

// Funkcionalnost 2: naročilo prevoza (obrazec s preverjanjem vnosa, vožnja se shrani lokalno).
export default function OrderRideScreen() {
  const params = useLocalSearchParams<{ taxiId?: string; destination?: string }>();
  const { isLoaded, favorites, addRide } = useAppData();
  const showToast = useToast();

  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [distance, setDistance] = useState('');
  const [note, setNote] = useState('');
  const [taxiId, setTaxiId] = useState(AVAILABLE_TAXIS[0]?.id ?? '');
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);

  // Predizpolni obrazec, ko uporabnik pride s podrobnosti taksija ali iz priljubljenih.
  // (Prilagoditev stanja med izrisom ob spremembi parametrov — priporočen vzorec Reacta.)
  const [appliedParams, setAppliedParams] = useState<{ taxiId?: string; destination?: string }>({});
  if (params.taxiId !== appliedParams.taxiId || params.destination !== appliedParams.destination) {
    if (params.taxiId && params.taxiId !== appliedParams.taxiId && AVAILABLE_TAXIS.some((t) => t.id === params.taxiId)) {
      setTaxiId(params.taxiId);
    }
    if (params.destination && params.destination !== appliedParams.destination) setDestination(params.destination);
    setAppliedParams({ taxiId: params.taxiId, destination: params.destination });
  }

  const selectedTaxi = AVAILABLE_TAXIS.find((t) => t.id === taxiId);
  const parsedDistance = parseDistance(distance).km;
  const priceEstimate = useMemo(
    () => (selectedTaxi && parsedDistance ? estimatePrice(selectedTaxi.startPrice, selectedTaxi.pricePerKm, parsedDistance) : null),
    [selectedTaxi, parsedDistance],
  );

  function validate(): FormErrors {
    const next: FormErrors = {
      pickup: validateAddress(pickup, 'lokacijo prevzema'),
      destination: validateAddress(destination, 'cilj'),
      distance: parseDistance(distance).error,
      note: validateNote(note),
    };
    if (!next.pickup && !next.destination && pickup.trim().toLowerCase() === destination.trim().toLowerCase()) {
      next.destination = 'Cilj mora biti drugačen od lokacije prevzema.';
    }
    return next;
  }

  async function handleSubmit() {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      showToast('Preveri označena polja.', 'error');
      return;
    }
    if (!selectedTaxi || parsedDistance === null || priceEstimate === null) {
      showToast('Izberi prost taksi.', 'error');
      return;
    }
    setSaving(true);
    const ride = await addRide({
      taxiId: selectedTaxi.id,
      pickup: pickup.trim(),
      destination: destination.trim(),
      distanceKm: parsedDistance,
      price: priceEstimate,
      note: note.trim(),
    });
    setSaving(false);
    if (!ride) {
      showToast('Naročila ni bilo mogoče shraniti. Poskusi znova.', 'error');
      return;
    }
    showToast(`Taksi ${selectedTaxi.company} je naročen! Prispe v ~${selectedTaxi.etaMin} min.`);
    setPickup('');
    setDestination('');
    setDistance('');
    setNote('');
    setErrors({});
    router.setParams({ taxiId: undefined, destination: undefined });
    router.push({ pathname: '/voznja/[id]', params: { id: ride.id } });
  }

  // Ob tipkanju odstrani napako pri polju, da uporabnik vidi, da jo je popravil.
  function clearError(field: keyof FormErrors) {
    if (errors[field]) setErrors((e) => ({ ...e, [field]: null }));
  }

  if (!isLoaded) return <Loading />;

  return (
    <Screen>
      <SectionTitle>Kam greš?</SectionTitle>

      <TextField
        label="Lokacija prevzema"
        placeholder="npr. Kidričeva cesta 1, Velenje"
        value={pickup}
        onChangeText={(t) => {
          setPickup(t);
          clearError('pickup');
        }}
        error={errors.pickup}
        autoCapitalize="words"
      />
      <FavoriteChips favorites={favorites} onSelect={(a) => {
          setPickup(a);
          clearError('pickup');
        }} />

      <TextField
        label="Cilj"
        placeholder="npr. Trg mladosti 3, Velenje"
        value={destination}
        onChangeText={(t) => {
          setDestination(t);
          clearError('destination');
        }}
        error={errors.destination}
        autoCapitalize="words"
      />
      <FavoriteChips favorites={favorites} onSelect={(a) => {
          setDestination(a);
          clearError('destination');
        }} />

      <TextField
        label="Približna razdalja (km)"
        placeholder="npr. 4,5"
        value={distance}
        onChangeText={(t) => {
          setDistance(t);
          clearError('distance');
        }}
        error={errors.distance}
        keyboardType="decimal-pad"
        hint="V v0.1 razdaljo vneseš sam; v naslednji različici jo izračuna zemljevid."
      />

      <TextField
        label="Opomba za voznika (neobvezno)"
        placeholder="npr. imam kovček"
        value={note}
        onChangeText={(t) => {
          setNote(t);
          clearError('note');
        }}
        error={errors.note}
      />

      <SectionTitle>Izberi taksi</SectionTitle>
      {AVAILABLE_TAXIS.length === 0 ? (
        <Text style={styles.muted}>Trenutno ni prostih taksijev.</Text>
      ) : (
        <View style={styles.chips}>
          {AVAILABLE_TAXIS.map((t) => (
            <Chip key={t.id} label={`${t.company} · ${t.etaMin} min`} selected={t.id === taxiId} onPress={() => setTaxiId(t.id)} />
          ))}
        </View>
      )}

      <Card>
        <Text style={styles.muted}>Ocenjena cena</Text>
        <Text style={styles.price}>{priceEstimate !== null ? formatPrice(priceEstimate) : '—'}</Text>
        {selectedTaxi && (
          <Text style={styles.muted}>
            Startnina {formatPrice(selectedTaxi.startPrice)} + {formatPrice(selectedTaxi.pricePerKm)}/km
          </Text>
        )}
      </Card>

      <Button title="Naroči taksi" onPress={handleSubmit} loading={saving} disabled={AVAILABLE_TAXIS.length === 0} />
    </Screen>
  );
}

function FavoriteChips({ favorites, onSelect }: { favorites: FavoriteAddress[]; onSelect: (address: string) => void }) {
  if (favorites.length === 0) return null;
  return (
    <View style={styles.chips}>
      {favorites.map((f) => (
        <Chip key={f.id} label={`★ ${f.label}`} onPress={() => onSelect(f.address)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: -spacing.sm },
  muted: { fontSize: fontSize.body, color: colors.textMuted },
  price: { fontSize: fontSize.heading, fontWeight: fontWeight.bold, color: colors.text },
});
