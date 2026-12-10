import { Droplet } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/theme';
import { formatMl } from '@/utils/format';
import { getWaterProgress } from '@/utils/water';
import { styles } from './styles';

type Props = {
  total: number;
  goal: number;
  onRegister: () => void;
};

export function WaterCard({ total, goal, onRegister }: Props) {
  const { percent, remaining, reached } = getWaterProgress(total, goal);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Água de hoje</Text>

      <Text style={styles.total}>
        {formatMl(total)}
        <Text style={styles.goal}> / {formatMl(goal)} ml</Text>
      </Text>

      <View
        style={styles.track}
        accessibilityRole='progressbar'
        accessibilityLabel='Progresso da meta de água'
        accessibilityValue={{ min: 0, max: 100, now: percent }}
      >
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>

      <Text style={styles.caption}>
        {reached
          ? 'Meta atingida · 100% da meta'
          : `${percent}% da meta · faltam ${formatMl(remaining)} ml`}
      </Text>

      <PrimaryButton
        label='Registrar água'
        icon={Droplet}
        color={colors.blue}
        accessibilityHint='Abre a aba Água para registrar um consumo'
        onPress={onRegister}
      />
    </View>
  );
}
