import type { ReactNode } from 'react';

import { AppText } from '@/components/AppText';

type RightSlotProps = {
  children: ReactNode;
};

/** 공통 컴포넌트의 오른쪽 자리. 글자나 숫자는 보조 설명 모양으로, 나머지는 그대로 보여 준다. */
export function RightSlot({ children }: RightSlotProps) {
  if (typeof children !== 'string' && typeof children !== 'number') {
    return children;
  }
  return (
    <AppText size="sm" weight="medium" color="textSecondary">
      {children}
    </AppText>
  );
}
