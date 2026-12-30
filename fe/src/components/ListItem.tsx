import { CaretRightIcon } from 'phosphor-react-native/src/icons/CaretRight';
import type { ReactElement, ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { RightSlot } from '@/components/RightSlot';
import { Touchable } from '@/components/Touchable';
import { colors, fontSize, size, spacing } from '@/theme';

type ListItemProps = {
  title: string;
  /** 제목 아래의 보조 설명 */
  description?: string;
  /** 왼쪽 사진이나 삽화 */
  left?: ReactElement;
  /** 오른쪽 값. 글자를 넣으면 보조 설명 모양으로 보인다. */
  right?: ReactNode;
  /** 넣으면 줄 전체를 누를 수 있고 화살표가 보인다. */
  onPress?: () => void;
};

/** 목록의 한 줄. 줄 사이에는 Divider를 둔다. */
export function ListItem({ title, description, left, right, onPress }: ListItemProps) {
  const content = (
    <>
      {left}
      <View style={styles.texts}>
        <AppText weight="bold">{title}</AppText>
        {description ? (
          <AppText size="sm" color="textSecondary">
            {description}
          </AppText>
        ) : null}
      </View>
      <RightSlot>{right}</RightSlot>
      {onPress && <CaretRightIcon color={colors.icon} size={fontSize.lg} />}
    </>
  );

  if (!onPress) {
    return <View style={styles.row}>{content}</View>;
  }
  return (
    <Touchable onPress={onPress} style={styles.row}>
      {content}
    </Touchable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: size.touch,
    paddingVertical: spacing.md,
  },
  texts: {
    flex: 1,
    gap: spacing.xxs,
  },
});
