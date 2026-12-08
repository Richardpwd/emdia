import { StyleSheet } from 'react-native';

import { fontFamily, MIN_TOUCH, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 15,
  },
});
