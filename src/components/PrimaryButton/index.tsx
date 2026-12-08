import { ComponentType } from 'react';
import { Pressable, PressableProps, Text } from 'react-native';
import { LucideProps } from 'lucide-react-native';

import { colors } from '@/theme';
import { styles } from './styles';

type Props = Omit<PressableProps, 'children'> & {
  label: string;
  icon?: ComponentType<LucideProps>;
  /** Cor de fundo do botão (padrão: verde da marca). */
  color?: string;
  /** Cor do texto e do ícone (padrão: branco). */
  textColor?: string;
};

export function PrimaryButton({
  label,
  icon: Icon,
  color = colors.green,
  textColor = colors.white,
  accessibilityLabel,
  ...rest
}: Props) {
  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={accessibilityLabel ?? label}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: color, opacity: pressed ? 0.85 : 1 },
      ]}
      {...rest}
    >
      {Icon && <Icon size={20} color={textColor} strokeWidth={1.75} />}
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}
