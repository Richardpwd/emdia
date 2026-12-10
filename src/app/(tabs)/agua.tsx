import { Plus } from 'lucide-react-native';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { WaterLogItem } from '@/components/WaterLogItem';
import { useEmDia } from '@/contexts/EmDiaContext';
import { colors, fontFamily, MIN_TOUCH, radius, spacing } from '@/theme';
import { formatMl } from '@/utils/format';
import { getWaterProgress } from '@/utils/water';

const SHORTCUTS = [200, 300, 500];

function Separator() {
  return <View style={styles.separator} />;
}

export default function WaterScreen() {
  const { waterLogs, waterTotal, waterGoal, addWater } = useEmDia();
  const { percent, reached } = getWaterProgress(waterTotal, waterGoal);
  const count = waterLogs.length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={waterLogs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <WaterLogItem log={item} />}
        contentContainerStyle={styles.content}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum registro de água hoje.</Text>
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <View>
              <Text style={styles.title} accessibilityRole='header'>
                Água
              </Text>
              <Text style={styles.subtitle}>Sua hidratação, no seu ritmo.</Text>
            </View>

            <View style={styles.summary}>
              <Text style={styles.total}>{formatMl(waterTotal)} ml</Text>
              <Text style={styles.meta}>
                Meta: {formatMl(waterGoal)} ml ·{' '}
                {reached ? 'meta atingida' : `${percent}% atingido`}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Registrar água</Text>
              <View style={styles.shortcuts}>
                {SHORTCUTS.map((ml) => (
                  <Pressable
                    key={ml}
                    accessibilityRole='button'
                    accessibilityLabel={`Registrar ${ml} mililitros de água`}
                    style={({ pressed }) => [
                      styles.shortcut,
                      { opacity: pressed ? 0.8 : 1 },
                    ]}
                    onPress={() => addWater(ml)}
                  >
                    <Plus size={16} color={colors.blue} strokeWidth={2} />
                    <Text style={styles.shortcutText}>{ml} ml</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.historyHeader}>
              <Text style={styles.sectionTitle}>Histórico de hoje</Text>
              <Text style={styles.count}>
                {count} {count === 1 ? 'registro' : 'registros'}
              </Text>
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  header: { gap: spacing.xl, marginBottom: spacing.md },
  title: { fontFamily: fontFamily.bold, fontSize: 28, color: colors.text },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  summary: {
    backgroundColor: colors.blueLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  total: { fontFamily: fontFamily.bold, fontSize: 36, color: colors.blue },
  meta: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    color: colors.textSecondary,
  },
  section: { gap: spacing.md },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 17,
    color: colors.text,
  },
  shortcuts: { flexDirection: 'row', gap: spacing.sm },
  shortcut: {
    flex: 1,
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    backgroundColor: colors.blueLight,
    borderRadius: radius.md,
  },
  shortcutText: {
    fontFamily: fontFamily.medium,
    fontSize: 15,
    color: colors.blue,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  count: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    color: colors.textSecondary,
  },
  separator: { height: spacing.sm },
  empty: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: spacing.xl,
  },
});
