import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/AppText';
import { Touchable } from '@/components/Touchable';
import { colors, radius, size, spacing } from '@/theme';

type ChipProps = {
  label: string;
  /** 글자 옆의 개수. 예: 조피볼락 2 */
  count?: number;
  selected: boolean;
  onPress: () => void;
  /** 지역 선택처럼 너비를 맞춰야 할 때 쓴다. */
  style?: StyleProp<ViewStyle>;
};

/** 목록을 거르거나 하나를 고르는 선택 버튼. 예: 전체 / 내가 잡은 어종, 지역 */
export function Chip({ label, count, selected, onPress, style }: ChipProps) {
  return (
    <Touchable
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, selected && styles.selected, style]}
    >
      <AppText size="sm" weight="bold" color={selected ? 'textOnPrimary' : 'textSecondary'}>
        {label}
      </AppText>
      {count !== undefined && (
        <AppText size="sm" weight="bold" color={selected ? 'textOnPrimary' : 'primary'}>
          {count}
        </AppText>
      )}
    </Touchable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xxs,
    minHeight: size.touch,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  selected: {
    backgroundColor: colors.primary,
  },
});
