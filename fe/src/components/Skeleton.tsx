import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, fontSize, radius } from '@/theme';

type SkeletonProps = {
  /** 불러온 뒤에 보일 내용과 비슷한 크기로 맞춘다. 예: { width: '40%' } */
  style?: StyleProp<ViewStyle>;
};

/** 불러오는 중인 내용의 자리. 기본은 글자 한 줄 크기다. */
export function Skeleton({ style }: SkeletonProps) {
  return <View importantForAccessibility="no-hide-descendants" style={[styles.skeleton, style]} />;
}

const styles = StyleSheet.create({
  skeleton: {
    height: fontSize.md,
    borderRadius: radius.sm,
    backgroundColor: colors.skeleton,
  },
});
