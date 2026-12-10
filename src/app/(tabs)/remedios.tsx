import { router } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MedicineItem } from '@/components/MedicineItem';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useEmDia } from '@/contexts/EmDiaContext';
import { colors, fontFamily, spacing } from '@/theme';

export default function MedicinesScreen() {
  const { medicines, markAsTaken } = useEmDia();
  const takenCount = medicines.filter((m) => m.taken).length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={medicines}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MedicineItem medicine={item} onMarkAsTaken={markAsTaken} />
        )}
        contentContainerStyle={styles.content}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum remédio cadastrado ainda.</Text>
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title} accessibilityRole='header'>
              Remédios
            </Text>
            <Text style={styles.subtitle}>
              Hoje · {takenCount} de {medicines.length} tomados
            </Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <PrimaryButton
              label='Adicionar remédio'
              icon={Plus}
              color={colors.greenLight}
              textColor={colors.green}
              onPress={() => router.push('/novo-remedio')}
            />
            <Text style={styles.notice}>
              Dados fictícios. O EmDia não recomenda remédios ou doses; apenas
              registra o que você informa.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  header: { marginBottom: spacing.lg },
  title: { fontFamily: fontFamily.bold, fontSize: 28, color: colors.text },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  footer: { marginTop: spacing.xl, gap: spacing.lg },
  notice: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  empty: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: spacing.xl,
  },
});
