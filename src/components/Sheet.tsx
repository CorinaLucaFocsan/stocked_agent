import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Easing, Keyboard, LayoutAnimation, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, type } from '@/theme';

type Props = {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
};

export const SHEET_OPEN_MS = 260; // sheets can focus a field once this has passed
const OPEN_MS = SHEET_OPEN_MS;
const CLOSE_MS = 200;

// Bottom sheet in the app palette, built on React Native's Modal.
// Slides up over a dimmed backdrop; tap the backdrop or × to close.
export function Sheet({ visible, onClose, title, children }: Props) {
  const insets = useSafeAreaInsets();
  const progress = useRef(new Animated.Value(0)).current; // 0 = hidden, 1 = open
  const [mounted, setMounted] = useState(visible); // stays true while the close animation runs
  const [height, setHeight] = useState(600);
  const [keyboard, setKeyboard] = useState(0); // keyboard height, so content sits above it

  // React Native's KeyboardAvoidingView doesn't work reliably inside a Modal,
  // so lift the sheet by the keyboard's height ourselves.
  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const move = (h: number, duration?: number) => {
      if (ios) LayoutAnimation.configureNext(LayoutAnimation.create(duration || 250, 'keyboard', 'opacity'));
      setKeyboard(h);
    };
    const show = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', (e) =>
      move(e.endCoordinates.height, e.duration),
    );
    const hide = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', (e) => move(0, e?.duration));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      Animated.timing(progress, {
        toValue: 1,
        duration: OPEN_MS,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    } else if (mounted) {
      Animated.timing(progress, {
        toValue: 0,
        duration: CLOSE_MS,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start(({ finished }) => finished && setMounted(false));
    }
  }, [visible]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [height, 0] });

  return (
    <Modal visible={mounted} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.root}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.scrim, { opacity: progress }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close" />
        </Animated.View>

        <Animated.View
          style={[
            styles.panel,
            { paddingBottom: (keyboard > 0 ? keyboard : insets.bottom) + spacing.lg, transform: [{ translateY }] },
          ]}
          onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
          accessibilityViewIsModal
        >
          <View style={styles.handle} />
          {title !== undefined && (
            <View style={styles.header}>
              <Text style={[type.heading, styles.title]}>{title}</Text>
              <Pressable onPress={onClose} hitSlop={12} accessibilityRole="button" accessibilityLabel="Close">
                <Text style={styles.close}>×</Text>
              </Pressable>
            </View>
          )}
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  scrim: { backgroundColor: colors.scrim },
  panel: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg + 8,
    borderTopRightRadius: radius.lg + 8,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.muted,
    marginBottom: spacing.md,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.lg },
  title: { color: colors.ink, flex: 1 },
  close: { color: colors.muted, fontSize: 28, lineHeight: 28 },
});
