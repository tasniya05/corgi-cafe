import type { ComponentProps } from 'react';
import { createPortal } from 'react-dom';
import { Dialog, PortalHost } from 'heroui-native';

const hostName = 'cafe-soft-hold';

export function SoftHoldPortal({ style, ...props }: ComponentProps<typeof Dialog.Portal>) {
  if (typeof document === 'undefined') return null;
  return (
    <>
      {createPortal(
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, pointerEvents: 'none' }}>
          <PortalHost name={hostName} />
        </div>,
        document.body,
      )}
      <Dialog.Portal
        {...props}
        hostName={hostName}
        style={[
          style,
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}
      />
    </>
  );
}
