import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Touchable } from '@/components/Touchable';
import { colors, radius, size, spacing } from '@/theme';

type SegmentedControlProps<Value extends string> = {
  options: { label: string; value: Value }[];
  value: Value;
  onChange: (value: Value) => void;
};

/** 화면 내용을 바꾸는 선택 버튼. 예: 포획 금지 / 크기 제한. 목록을 거를 때는 Chip을 쓴다. */
export function SegmentedControl<Value extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) {
  return (
    <View accessibilityRole="tablist" style={styles.container}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Touchable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.value)}
            style={[styles.segment, selected && styles.selected]}
          >
            <AppText weight="bold" color={selected ? 'textOnPrimary' : 'textSecondary'}>
              {option.label}
            </AppText>
          </Touchable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.xxs,
    padding: spacing.xxs,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: size.touch,
    borderRadius: radius.md,
  },
  selected: {
    backgroundColor: colors.primary,
  },
});
