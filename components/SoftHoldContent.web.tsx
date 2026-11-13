import type { ComponentProps } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Dialog } from 'heroui-native';

export function SoftHoldContent({ style, ...props }: ComponentProps<typeof Dialog.Content>) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  return (
    <>
      <style>{`
        [data-testid="soft-hold-dialog"] [data-testid="soft-hold-body"],
        [data-testid="order-item-dialog"] [data-testid="order-item-body"] {
          min-height: 0;
          flex-shrink: 1;
          margin-bottom: 8px;
          overscroll-behavior: contain;
        }
      `}</style>
      <Dialog.Content
        {...props}
        animation={false}
        style={[style, { maxHeight: height - insets.top - insets.bottom - 40 }]}
      />
    </>
  );
}
