import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useEmDia } from '@/contexts/EmDiaContext';
import { colors, fontFamily, radius, spacing } from '@/theme';

export default function NewMedicineScreen() {
  const { addMedicine } = useEmDia();
  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [quantity, setQuantity] = useState('');
  const [time, setTime] = useState('');

  function handleSave() {
    const trimmedName = name.trim();
    const trimmedDose = dose.trim();
    const trimmedQuantity = quantity.trim();
    const trimmedTime = time.trim();

    if (!trimmedName || !trimmedDose || !trimmedQuantity || !trimmedTime) {
      Alert.alert('Campos obrigatórios', 'Preencha todos os campos para continuar.');
      return;
    }

    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(trimmedTime)) {
      Alert.alert(
        'Horário inválido',
        'Informe o horário no formato de 24 horas, como 08:00.',
      );
      return;
    }

    addMedicine({
      name: trimmedName,
      dose: trimmedDose,
      quantity: trimmedQuantity,
      time: trimmedTime,
    });
    router.back();
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps='handled'
        >
          <Pressable
            accessibilityRole='button'
            accessibilityLabel='Voltar'
            hitSlop={8}
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.backButton,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <ArrowLeft size={22} color={colors.text} strokeWidth={1.75} />
            <Text style={styles.backLabel}>Voltar</Text>
          </Pressable>

          <View style={styles.header}>
            <Text style={styles.title} accessibilityRole='header'>
              Adicionar remédio
            </Text>
            <Text style={styles.subtitle}>
              Registre as informações indicadas por você.
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>Nome do remédio</Text>
              <TextInput
                accessibilityLabel='Nome do remédio'
                autoCapitalize='words'
                onChangeText={setName}
                placeholder='Ex.: Vitamina D'
                placeholderTextColor={colors.textSecondary}
                returnKeyType='next'
                style={styles.input}
                value={name}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Dose</Text>
              <TextInput
                accessibilityLabel='Dose informada'
                onChangeText={setDose}
                placeholder='Ex.: 50 mg'
                placeholderTextColor={colors.textSecondary}
                returnKeyType='next'
                style={styles.input}
                value={dose}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Quantidade</Text>
              <TextInput
                accessibilityLabel='Quantidade informada'
                onChangeText={setQuantity}
                placeholder='Ex.: 1 comprimido'
                placeholderTextColor={colors.textSecondary}
                returnKeyType='next'
                style={styles.input}
                value={quantity}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Horário</Text>
              <TextInput
                accessibilityLabel='Horário no formato de 24 horas'
                keyboardType='numbers-and-punctuation'
                maxLength={5}
                onChangeText={setTime}
                placeholder='HH:MM'
                placeholderTextColor={colors.textSecondary}
                returnKeyType='done'
                style={styles.input}
                value={time}
              />
              <Text style={styles.helper}>Use o formato de 24 horas, por exemplo 08:00.</Text>
            </View>
          </View>

          <View style={styles.footer}>
            <PrimaryButton label='Salvar remédio' onPress={handleSave} />
            <Text style={styles.notice}>
              O EmDia não recomenda remédios nem doses; apenas registra o que
              você informa.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    padding: spacing.lg,
    gap: spacing.xl,
  },
  backButton: {
    alignSelf: 'flex-start',
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  backLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 15,
    color: colors.text,
  },
  header: { gap: spacing.xs },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 28,
    color: colors.text,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.textSecondary,
  },
  form: { gap: spacing.lg },
  field: { gap: spacing.sm },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 15,
    color: colors.text,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.white,
    fontFamily: fontFamily.regular,
    fontSize: 16,
    color: colors.text,
  },
  helper: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  footer: { marginTop: 'auto', gap: spacing.md },
  notice: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
