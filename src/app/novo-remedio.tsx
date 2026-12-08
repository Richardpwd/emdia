import { router } from 'expo-router';
import { Check, X } from 'lucide-react-native';
import { useState } from 'react';
import {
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
import { colors, fontFamily, MIN_TOUCH, radius, spacing } from '@/theme';

const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

// Modal de cadastro de remédio. O app apenas registra o que a pessoa informa.
export default function NewMedicineScreen() {
  const { addMedicine } = useEmDia();
  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [quantity, setQuantity] = useState('');
  const [time, setTime] = useState('');
  const [error, setError] = useState('');

  function handleSave() {
    if (!name.trim() || !dose.trim() || !quantity.trim()) {
      return setError('Preencha nome, dose e quantidade.');
    }
    if (!TIME_REGEX.test(time.trim())) {
      return setError('Informe o horário no formato HH:MM (ex.: 08:00).');
    }

    addMedicine({
      name: name.trim(),
      dose: dose.trim(),
      quantity: quantity.trim(),
      time: time.trim(),
    });
    router.back();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps='handled'
        >
          <View style={styles.header}>
            <Text style={styles.title}>Novo remédio</Text>
            <Pressable
              accessibilityRole='button'
              accessibilityLabel='Fechar'
              style={styles.close}
              onPress={() => router.back()}
            >
              <X size={22} color={colors.textSecondary} strokeWidth={1.75} />
            </Pressable>
          </View>

          <Field
            label='Nome'
            value={name}
            onChangeText={setName}
            placeholder='Ex.: Vitamina D'
          />
          <Field
            label='Dose'
            value={dose}
            onChangeText={setDose}
            placeholder='Ex.: 1.000 UI'
          />
          <Field
            label='Quantidade'
            value={quantity}
            onChangeText={setQuantity}
            placeholder='Ex.: 1 cápsula'
          />
          <Field
            label='Horário'
            value={time}
            onChangeText={setTime}
            placeholder='HH:MM'
            keyboardType='numbers-and-punctuation'
            maxLength={5}
          />

          {!!error && <Text style={styles.error}>{error}</Text>}

          <PrimaryButton label='Salvar remédio' icon={Check} onPress={handleSave} />

          <Text style={styles.notice}>
            Dados fictícios. O EmDia não recomenda remédios ou doses; apenas
            registra o que você informa.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type FieldProps = React.ComponentProps<typeof TextInput> & { label: string };

function Field({ label, ...rest }: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor={colors.textSecondary}
        accessibilityLabel={label}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontFamily: fontFamily.bold, fontSize: 24, color: colors.text },
  close: {
    width: MIN_TOUCH,
    height: MIN_TOUCH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: { gap: spacing.xs },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    color: colors.text,
  },
  input: {
    minHeight: MIN_TOUCH,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.text,
  },
  error: {
    fontFamily: fontFamily.medium,
    fontSize: 13,
    color: '#C0392B',
  },
  notice: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
