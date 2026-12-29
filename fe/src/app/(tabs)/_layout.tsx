import { Tabs } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import CalendarOff from 'lucide-react-native/icons/calendar-off';
import CirclePlus from 'lucide-react-native/icons/circle-plus';
import FishSymbol from 'lucide-react-native/icons/fish-symbol';
import House from 'lucide-react-native/icons/house';
import UserRound from 'lucide-react-native/icons/user-round';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { colors, size, spacing } from '@/theme';

const TAB_BAR_HEIGHT = 64; // 피그마 홈 화면의 하단 메뉴 높이

const tabs: { name: string; title: string; Icon: LucideIcon }[] = [
  { name: 'index', title: '홈', Icon: House },
  { name: 'closed-season', title: '금어기', Icon: CalendarOff },
  { name: 'record', title: '기록', Icon: CirclePlus },
  { name: 'species', title: '도감', Icon: FishSymbol },
  { name: 'my-page', title: '내 정보', Icon: UserRound },
];

export default function TabsLayout() {
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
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
