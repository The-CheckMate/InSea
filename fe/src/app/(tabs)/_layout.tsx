import { Tabs } from 'expo-router';
import type { Icon } from 'phosphor-react-native';
import { CalendarSlashIcon } from 'phosphor-react-native/src/icons/CalendarSlash';
import { FishSimpleIcon } from 'phosphor-react-native/src/icons/FishSimple';
import { HouseIcon } from 'phosphor-react-native/src/icons/House';
import { PlusCircleIcon } from 'phosphor-react-native/src/icons/PlusCircle';
import { UserIcon } from 'phosphor-react-native/src/icons/User';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { colors, size, spacing } from '@/theme';

const TAB_BAR_HEIGHT = 73; // 피그마 "InSea / 디자인 기준"의 하단 메뉴 높이

const tabs: { name: string; title: string; Icon: Icon }[] = [
  { name: 'index', title: '홈', Icon: HouseIcon },
  { name: 'closed-season', title: '금어기', Icon: CalendarSlashIcon },
  { name: 'record', title: '기록', Icon: PlusCircleIcon },
  { name: 'species', title: '도감', Icon: FishSimpleIcon },
  { name: 'my-page', title: '내 정보', Icon: UserIcon },
];

export default function TabsLayout() {
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarLabelPosition: 'below-icon', // 넓은 화면에서도 글자를 아이콘 아래에 둔다.
        tabBarStyle: {
          height: TAB_BAR_HEIGHT + bottom,
          paddingTop: spacing.xxs,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
      }}
    >
      {tabs.map(({ name, title, Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ focused }) => (
              <Icon color={focused ? colors.primary : colors.icon} size={size.icon} />
            ),
            tabBarLabel: ({ focused }) => (
              <AppText
                maxFontSizeMultiplier={1.3} // 휴대폰 글자 크기를 크게 해도 메뉴에서 잘리지 않게 한다.
                size="xs"
                weight={focused ? 'bold' : 'regular'}
                color={focused ? 'primary' : 'textSecondary'}
              >
                {title}
              </AppText>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
