import { StyleSheet, View, type ViewProps } from 'react-native';

import { borderWidth, colors, radius, spacing } from '@/theme';

type CardProps = ViewProps & {
  /** 고르거나 펼친 카드에 파란 테두리를 두른다. */
  selected?: boolean;
};

export function Card({ selected = false, style, ...props }: CardProps) {
  return <View style={[styles.card, selected && styles.selected, style]} {...props} />;
}

const styles = StyleSheet.create({
  card: {
    // 고를 때 내용이 밀리지 않도록 테두리 자리를 항상 둔다.
    padding: spacing.md - borderWidth.md,
    borderWidth: borderWidth.md,
    borderColor: 'transparent',
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  selected: {
    borderColor: colors.primary,
  },
});
