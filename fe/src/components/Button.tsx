import { CaretRightIcon } from 'phosphor-react-native/src/icons/CaretRight';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Touchable } from '@/components/Touchable';
import { colors, fontSize, radius, size as sizes, spacing } from '@/theme';

type ButtonProps = {
  title: string;
  onPress: () => void;
  /** primary: 파란색, secondary: 연한 파란색, text: 배경 없이 글자만 */
  variant?: 'primary' | 'secondary' | 'text';
  /** text는 항상 작은 글자로 보인다. */
  size?: 'lg' | 'sm';
  /** 다른 화면으로 이동하는 버튼에 화살표를 붙인다. */
  chevron?: boolean;
  /** 저장처럼 기다리는 동안 켠다. 다시 눌리지 않아 두 번 저장되지 않는다. */
  loading?: boolean;
  disabled?: boolean;
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'lg',
  chevron = false,
  loading = false,
  disabled = false,
}: ButtonProps) {
  const isText = variant === 'text';
  const textSize = isText || size === 'sm' ? 'sm' : 'md';
  const color = disabled ? 'textSecondary' : variant === 'primary' ? 'textOnPrimary' : 'primary';

  return (
    <Touchable
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      hitSlop={isText ? spacing.sm : undefined} // 글자만 보여도 44 이상 눌리게 한다.
      onPress={onPress}
      style={[
        styles.base,
        !isText && styles[size],
        !isText && { backgroundColor: disabled ? colors.border : backgroundColors[variant] },
      ]}
    >
      <View style={[styles.content, loading && styles.hidden]}>
        <AppText size={textSize} weight="bold" color={color} style={styles.title}>
          {title}
        </AppText>
        {chevron && (
          <CaretRightIcon color={colors[color]} size={fontSize[textSize]} weight="bold" />
        )}
      </View>
      {loading && <ActivityIndicator color={colors[color]} style={StyleSheet.absoluteFill} />}
    </Touchable>
  );
}

const backgroundColors = {
  primary: colors.primary,
  secondary: colors.primarySoft,
} as const;

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  lg: {
    minHeight: sizes.button,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
  },
  sm: {
    minHeight: sizes.touch,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.sm,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  title: {
    flexShrink: 1,
    textAlign: 'center',
  },
  hidden: {
    opacity: 0,
  },
});
