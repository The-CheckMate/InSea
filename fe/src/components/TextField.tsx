import type { ComponentProps, ReactNode } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { RightSlot } from '@/components/RightSlot';
import {
  borderWidth,
  colors,
  fontFamily,
  fontSize,
  fontWeight,
  radius,
  size,
  spacing,
} from '@/theme';

type TextFieldProps = Omit<ComponentProps<typeof TextInput>, 'style'> & {
  /** 입력창 오른쪽에 둘 버튼이나 단위 */
  right?: ReactNode;
};

export function TextField({ right, ...props }: TextFieldProps) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholderTextColor={colors.textSecondary}
        style={[styles.input, props.multiline && styles.multiline]}
        {...props}
      />
      <RightSlot>{right}</RightSlot>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: size.input,
    paddingHorizontal: spacing.md,
    borderWidth: borderWidth.sm,
    borderColor: colors.border,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    alignSelf: 'stretch',
    paddingVertical: spacing.sm,
    paddingHorizontal: 0,
    color: colors.text,
    fontFamily,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    includeFontPadding: false,
  },
  multiline: {
    textAlignVertical: 'top',
  },
});
