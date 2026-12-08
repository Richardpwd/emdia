import { Check, Clock } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/theme';
import { Medicine } from '@/types';
import { styles } from './styles';

type Props = {
  medicine: Medicine;
  onMarkAsTaken: (id: string) => void;
};

export function MedicineItem({ medicine, onMarkAsTaken }: Props) {
  const { id, name, dose, quantity, time, taken } = medicine;

  return (
    <View style={[styles.container, taken && styles.containerTaken]}>
      <View style={styles.header}>
        <View style={styles.info}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.details}>
            {dose} · {quantity}
          </Text>
          <View style={styles.timeRow}>
            <Clock size={14} color={colors.textSecondary} strokeWidth={1.75} />
            <Text style={styles.time}>{time}</Text>
          </View>
        </View>

        <View style={[styles.tag, taken ? styles.tagTaken : styles.tagPending]}>
          {taken && <Check size={14} color={colors.green} strokeWidth={2} />}
          <Text style={[styles.tagText, taken && styles.tagTextTaken]}>
            {taken ? 'Tomado' : 'Pendente'}
          </Text>
        </View>
      </View>

      {!taken && (
        <PrimaryButton
          label='Marcar como tomado'
          icon={Check}
          accessibilityLabel={`Marcar ${name} como tomado`}
          onPress={() => onMarkAsTaken(id)}
        />
      )}
    </View>
  );
}
