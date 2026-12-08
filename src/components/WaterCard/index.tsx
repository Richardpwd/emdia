import { Droplet } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/theme';
import { formatMl } from '@/utils/format';
import { styles } from './styles';

type Props = {
  total: number;
  goal: number;
  onRegister: () => void;
};

export function WaterCard({ total, goal, onRegister }: Props) {
  const percent = Math.min(100, Math.round((total / goal) * 100));
  const remaining = Math.max(0, goal - total);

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
        accessibilityValue={{ min: 0, max: 100, now: percent }}
      >
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>

      <Text style={styles.caption}>
        {percent}% da meta · faltam {formatMl(remaining)} ml
      </Text>

      <PrimaryButton
        label='Registrar água'
        icon={Droplet}
        color={colors.blue}
        onPress={onRegister}
      />
    </View>
  );
}
