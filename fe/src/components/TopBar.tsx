import { CaretLeftIcon } from 'phosphor-react-native/src/icons/CaretLeft';
import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Touchable } from '@/components/Touchable';
import { colors, radius, size, spacing } from '@/theme';

type TopBarProps = {
  title: string;
  /** 넣으면 뒤로 가기 버튼이 보인다. */
  onBack?: () => void;
  /** 오른쪽에 둘 버튼 */
  right?: ReactElement;
};

/** 화면 맨 위에 둔다. 상태 표시줄 높이를 스스로 더하므로 SafeAreaView로 감싸지 않는다. */
export function TopBar({ title, onBack, right }: TopBarProps) {
  const { top } = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: top }]}>
      <View style={[styles.bar, onBack && styles.barWithBack]}>
        {onBack && (
          <Touchable accessibilityLabel="뒤로 가기" onPress={onBack} style={styles.back}>
            <CaretLeftIcon color={colors.text} size={size.icon} weight="bold" />
          </Touchable>
        )}
        <AppText
          accessibilityRole="header"
          numberOfLines={1}
          size="xxl"
          weight="bold"
          style={styles.title}
        >
          {title}
        </AppText>
        {right}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: size.topBar,
    paddingHorizontal: spacing.lg,
  },
  barWithBack: {
    paddingLeft: spacing.sm,
  },
  back: {
    alignItems: 'center',
    justifyContent: 'center',
    width: size.touch,
    height: size.touch,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
  },
  title: {
    flex: 1,
  },
});
