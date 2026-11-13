import { useId, type ComponentProps } from 'react';
import { Modal, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Dialog, PortalHost, useDialog } from 'heroui-native';

// Give the iOS dialog its own screen-sized host rather than attaching the
// content to FullWindowOverlay's separate native coordinate space.
export function SoftHoldPortal({ style, ...props }: ComponentProps<typeof Dialog.Portal>) {
  const { isOpen, onOpenChange } = useDialog();
  const hostName = useId();

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="none"
      presentationStyle="overFullScreen"
      onRequestClose={() => onOpenChange(false)}
    >
      <GestureHandlerRootView style={styles.root}>
        <PortalHost name={hostName} />
        <Dialog.Portal
          {...props}
          hostName={hostName}
          disableFullWindowOverlay
          style={[style, styles.portal]}
        />
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  portal: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
