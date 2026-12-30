import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { colors, radius, spacing } from '@/theme';

type EmptyStateProps = {
  /** 예: 이 시간대의 파고 정보가 없어요. */
  message: string;
};

/** 서버가 응답했지만 보여 줄 값이 없을 때 쓴다. 불러오지 못했을 때는 ErrorState를 쓴다. */
export function EmptyState({ message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <AppText size="sm" weight="medium" color="textSecondary" style={styles.message}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
  },
  message: {
    textAlign: 'center',
  },
});
