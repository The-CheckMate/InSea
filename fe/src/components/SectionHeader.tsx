import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { RightSlot } from '@/components/RightSlot';
import { spacing } from '@/theme';

type SectionHeaderProps = {
  title: string;
  /** 오른쪽 버튼이나 안내. 글자를 넣으면 보조 설명 모양으로 보인다. */
  right?: ReactNode;
};

/** 구역이나 카드의 제목. 예: 최근 기록 / 전체 보기 */
export function SectionHeader({ title, right }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <AppText accessibilityRole="header" size="lg" weight="bold" style={styles.title}>
        {title}
      </AppText>
      <RightSlot>{right}</RightSlot>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
  },
});
