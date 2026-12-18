import { StyleSheet, Text } from 'react-native';

import { colors, fontSize, fontWeight, radius, spacing } from '@/constants/theme';
import type { RideStatus } from '@/types';
import { STATUS_LABELS } from '@/utils/format';

const STATUS_COLORS: Record<RideStatus, { bg: string; fg: string }> = {
  naroceno: { bg: colors.infoBg, fg: colors.info },
  zakljuceno: { bg: colors.successBg, fg: colors.success },
  preklicano: { bg: colors.dangerBg, fg: colors.danger },
};

export function StatusBadge({ status }: { status: RideStatus }) {
  const c = STATUS_COLORS[status];
  return <Text style={[styles.badge, { backgroundColor: c.bg, color: c.fg }]}>{STATUS_LABELS[status]}</Text>;
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    overflow: 'hidden',
    fontSize: fontSize.small,
    fontWeight: fontWeight.bold,
  },
});
