import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { spacing } from '@/theme';

type ErrorStateProps = {
  /** 예: 예보를 불러오지 못했어요. */
  message: string;
  onRetry: () => void;
  /** 다시 불러오는 동안 켠다. */
  retrying?: boolean;
};

/** 불러오지 못했을 때 쓴다. 화면 전체가 아니라 실패한 카드 안에만 넣는다. */
export function ErrorState({ message, onRetry, retrying = false }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <AppText size="sm" weight="medium" color="textSecondary" style={styles.message}>
        {message}
      </AppText>
      <Button title="다시 시도" size="sm" loading={retrying} onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  message: {
    textAlign: 'center',
  },
});
