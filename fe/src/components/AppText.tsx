import { StyleSheet, Text, type TextProps } from 'react-native';

import { colors, fontFamily, fontSize, fontWeight, lineHeight } from '@/theme';

type AppTextProps = TextProps & {
  size?: keyof typeof fontSize;
  weight?: keyof typeof fontWeight;
  color?: keyof typeof colors;
};

/** 앱의 모든 글자에 쓴다. Noto Sans KR 글꼴과 크기에 맞는 줄 높이가 적용된다. */
export function AppText({
  size = 'md',
  weight = 'regular',
  color = 'text',
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      style={[
        styles.base,
        {
          color: colors[color],
          fontSize: fontSize[size],
          fontWeight: fontWeight[weight],
          lineHeight: lineHeight[size],
        },
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    fontFamily,
    includeFontPadding: false,
  },
});
