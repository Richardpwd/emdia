import { router } from 'expo-router';
import { Sun } from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MedicineItem } from '@/components/MedicineItem';
import { WaterCard } from '@/components/WaterCard';
import { useEmDia } from '@/contexts/EmDiaContext';
import { colors, fontFamily, spacing } from '@/theme';
import { formatShortDate } from '@/utils/format';

export default function HomeScreen() {
  const { waterTotal, waterGoal, nextMedicine, markAsTaken } = useEmDia();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.brand}>EmDia</Text>
          <Text style={styles.date}>{formatShortDate()}</Text>
        </View>

        <View>
          <View style={styles.greetingRow}>
            <Text style={styles.greeting}>Olá, Marina</Text>
            <Sun size={24} color='#E8A317' strokeWidth={1.75} />
          </View>
          <Text style={styles.motto}>Um cuidado de cada vez.</Text>
        </View>

        <WaterCard
          total={waterTotal}
          goal={waterGoal}
          onRegister={() => router.navigate('/agua')}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Próximo remédio</Text>
          {nextMedicine ? (
            <MedicineItem medicine={nextMedicine} onMarkAsTaken={markAsTaken} />
          ) : (
            <Text style={styles.empty}>Nenhum remédio pendente hoje.</Text>
          )}
        </View>

        <Text style={styles.footer}>
          Metas e horários informados por você. Seus registros, todos em um só
          lugar.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.xl },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { fontFamily: fontFamily.bold, fontSize: 20, color: colors.green },
  date: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    color: colors.textSecondary,
  },
  greetingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  greeting: { fontFamily: fontFamily.bold, fontSize: 26, color: colors.text },
  motto: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  section: { gap: spacing.md },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 17,
    color: colors.text,
  },
  empty: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    color: colors.textSecondary,
  },
  footer: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
