import { StyleSheet } from 'react-native';

import { colors, fontFamily, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.blueLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: {
    fontFamily: fontFamily.medium,
    fontSize: 15,
    color: colors.blue,
  },
  total: {
    fontFamily: fontFamily.bold,
    fontSize: 32,
    color: colors.text,
  },
  goal: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    color: colors.textSecondary,
  },
  track: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.blue,
  },
  caption: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    color: colors.textSecondary,
  },
});
