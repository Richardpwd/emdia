import { Droplet } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { colors } from '@/theme';
import { WaterLog } from '@/types';
import { formatMl } from '@/utils/format';
import { styles } from './styles';

type Props = {
  log: WaterLog;
};

export function WaterLogItem({ log }: Props) {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityLabel={`${formatMl(log.ml)} mililitros às ${log.time}`}
    >
      <View style={styles.iconBox}>
        <Droplet size={18} color={colors.blue} strokeWidth={1.75} />
      </View>
      <Text style={styles.volume}>{formatMl(log.ml)} ml</Text>
      <Text style={styles.time}>{log.time}</Text>
    </View>
  );
}
