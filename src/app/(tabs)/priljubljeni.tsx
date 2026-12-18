import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Loading } from '@/components/Loading';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { TextField } from '@/components/TextField';
import { colors, fontSize, fontWeight, spacing, touchTarget } from '@/constants/theme';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/context/ToastContext';
import type { FavoriteAddress } from '@/types';
import { confirmAction } from '@/utils/confirm';
import { validateAddress, validateLabel } from '@/utils/validation';

// Priljubljeni naslovi za hitrejše naročanje.
export default function FavoritesScreen() {
  const { isLoaded, favorites, addFavorite, deleteFavorite } = useAppData();
  const showToast = useToast();
  const [label, setLabel] = useState('');
  const [address, setAddress] = useState('');
  const [labelError, setLabelError] = useState<string | null>(null);
  const [addressError, setAddressError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (!isLoaded) return <Loading />;

  async function handleAdd() {
    const lErr = validateLabel(label, favorites.map((f) => f.label));
    const aErr = validateAddress(address, 'naslov');
    setLabelError(lErr);
    setAddressError(aErr);
    if (lErr || aErr) {
      showToast('Preveri označena polja.', 'error');
      return;
    }
    setSaving(true);
    const ok = await addFavorite(label, address);
    setSaving(false);
    if (ok) {
      showToast(`Naslov "${label.trim()}" je shranjen.`);
      setLabel('');
      setAddress('');
    } else {
      showToast('Shranjevanje ni uspelo. Poskusi znova.', 'error');
    }
  }

  async function handleDelete(fav: FavoriteAddress) {
    const ok = await confirmAction('Izbriši naslov', `Želiš izbrisati "${fav.label}"?`, 'Izbriši');
    if (!ok) return;
    showToast((await deleteFavorite(fav.id)) ? `"${fav.label}" je izbrisan.` : 'Brisanje ni uspelo.', 'info');
  }

  return (
    <Screen>
      <SectionTitle>Moji naslovi</SectionTitle>
      {favorites.length === 0 ? (
        <EmptyState icon="star-outline" title="Ni shranjenih naslovov" message="Dodaj naslov, ki ga pogosto uporabljaš, npr. Doma ali Služba." />
      ) : (
        favorites.map((fav) => (
          <Card key={fav.id}>
            <View style={styles.row}>
              <Ionicons name="star" size={22} color={colors.primaryDark} />
              <View style={styles.texts}>
                <Text style={styles.label}>{fav.label}</Text>
                <Text style={styles.address}>{fav.address}</Text>
              </View>
              <Pressable
                onPress={() => handleDelete(fav)}
                accessibilityRole="button"
                accessibilityLabel={`Izbriši ${fav.label}`}
                style={styles.iconButton}>
                <Ionicons name="trash-outline" size={22} color={colors.danger} />
              </Pressable>
            </View>
            <Button
              title="Naroči taksi sem"
              variant="secondary"
              onPress={() => router.navigate({ pathname: '/naroci', params: { destination: fav.address } })}
            />
          </Card>
        ))
      )}

      <SectionTitle>Dodaj nov naslov</SectionTitle>
      <TextField
        label="Ime"
        placeholder="npr. Služba"
        value={label}
        onChangeText={(t) => {
          setLabel(t);
          setLabelError(null);
        }}
        error={labelError}
      />
      <TextField
        label="Naslov"
        placeholder="npr. Koroška cesta 10, Velenje"
        value={address}
        onChangeText={(t) => {
          setAddress(t);
          setAddressError(null);
        }}
        error={addressError}
        autoCapitalize="words"
      />
      <Button title="Shrani naslov" onPress={handleAdd} loading={saving} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  texts: { flex: 1 },
  label: { fontSize: fontSize.large, fontWeight: fontWeight.bold, color: colors.text },
  address: { fontSize: fontSize.body, color: colors.textMuted },
  iconButton: { width: touchTarget, height: touchTarget, alignItems: 'center', justifyContent: 'center' },
});
