import { StyleSheet, View } from 'react-native';

import { borderWidth, colors } from '@/theme';

/** 카드 안의 구분선. 목록에서는 FlatList의 ItemSeparatorComponent로 쓴다. */
export function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  divider: {
    height: borderWidth.sm,
    backgroundColor: colors.border,
  },
});
