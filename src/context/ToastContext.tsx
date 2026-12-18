import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { Animated, Platform, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fontSize, fontWeight, maxContentWidth, radius, spacing } from '@/constants/theme';

// Kratko obvestilo na dnu zaslona (uspeh / napaka / info). Deluje enako na telefonu in na spletu.

type ToastType = 'success' | 'error' | 'info';
type Toast = { id: number; message: string; type: ToastType };

const ToastContext = createContext<((message: string, type?: ToastType) => void) | null>(null);

const TOAST_DURATION_MS = 2600;

const TOAST_COLORS: Record<ToastType, { bg: string; fg: string }> = {
  success: { bg: colors.success, fg: '#FFFFFF' },
  error: { bg: colors.danger, fg: '#FFFFFF' },
  info: { bg: colors.text, fg: '#FFFFFF' },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const [opacity] = useState(() => new Animated.Value(0));
  const insets = useSafeAreaInsets();

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    opacity.setValue(0);
    Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: Platform.OS !== 'web' }).start();
    const timer = setTimeout(() => {
      Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: Platform.OS !== 'web' }).start(() => setToast(null));
    }, TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [toast, opacity]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.toast,
            { opacity, bottom: insets.bottom + 90, backgroundColor: TOAST_COLORS[toast.type].bg },
          ]}
          accessibilityLiveRegion="polite"
          accessibilityRole="alert">
          <Text style={[styles.text, { color: TOAST_COLORS[toast.type].fg }]}>{toast.message}</Text>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast mora biti uporabljen znotraj ToastProvider');
  return ctx;
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    alignSelf: 'center',
    maxWidth: maxContentWidth,
    paddingVertical: spacing.md - 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  text: { fontSize: fontSize.body, fontWeight: fontWeight.medium, textAlign: 'center' },
});
