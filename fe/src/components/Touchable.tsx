import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

type TouchableProps = Omit<PressableProps, 'style'> & {
  style?: StyleProp<ViewStyle>;
};

/** 누를 수 있는 영역. 누르는 동안 흐려진다. 공통 컴포넌트로 만들 수 없는 모양에만 직접 쓴다. */
export function Touchable({ style, ...props }: TouchableProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [style, pressed && { opacity: 0.6 }]}
      {...props}
    />
  );
}
