import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { colors, spacing } from '@/theme';

type PlaceholderScreenProps = {
  title: string;
};

/** 아직 만들지 않은 화면의 자리. 실제 화면으로 모두 바꾸면 이 파일을 지운다. */
export function PlaceholderScreen({ title }: PlaceholderScreenProps) {
  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <AppText size="xxl" weight="bold">
        {title}
      </AppText>
      <AppText size="sm" color="textSecondary">
        준비 중인 화면입니다.
      </AppText>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: spacing.xs,
    padding: spacing.md,
    backgroundColor: colors.background,
  },
});
