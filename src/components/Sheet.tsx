import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Animated,
  Easing,
  Keyboard,
  LayoutAnimation,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { colors, elevation, layout, motion, radius, sizes, space, type } from '@/theme/tokens';

type Props = {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
};

/** Sheets can focus a field once the open spring has settled. */
export const SHEET_OPEN_MS = motion.slow;

const CLOSE_ICON = sizes.icon.sm - space.xs; // 12

// Design system §7.7, built on React Native's Modal (the doc allows a non-gorhom modal).
// Slides up over the scrim; tap the scrim or × to close.
export function Sheet({ visible, onClose, title, children }: Props) {
  const insets = useSafeAreaInsets();
  const progress = useRef(new Animated.Value(0)).current; // 0 = hidden, 1 = open
  const [mounted, setMounted] = useState(visible); // stays true while closing
  const [height, setHeight] = useState(0);
  const [keyboard, setKeyboard] = useState(0);

  // KeyboardAvoidingView is unreliable inside a Modal, so lift content by the keyboard height
  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const move = (h: number, duration?: number) => {
      if (ios) LayoutAnimation.configureNext(LayoutAnimation.create(duration || motion.base, 'keyboard', 'opacity'));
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
      Animated.spring(progress, { toValue: 1, ...motion.sheetSpring, useNativeDriver: true }).start();
    } else if (mounted) {
      Animated.timing(progress, {
        toValue: 0,
        duration: motion.base,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start(({ finished }) => finished && setMounted(false));
    }
  }, [visible]);

  // Until measured, start well off screen
  const OFFSCREEN = 1000;
  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [height || OFFSCREEN, 0] });

  return (
    <Modal visible={mounted} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.root}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.scrim, { opacity: progress }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close" />
        </Animated.View>

        <Animated.View
          style={[
            styles.panel,
            { paddingBottom: (keyboard > 0 ? keyboard : insets.bottom) + space.xl, transform: [{ translateY }] },
          ]}
          onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
          accessibilityViewIsModal
        >
          <View style={styles.handle} />
          {title !== undefined && (
            <View style={styles.header}>
              <Text style={[type.title, styles.title]} maxFontSizeMultiplier={1.4}>
                {title}
              </Text>
              <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" style={styles.close}>
                <Icon name="close" size={CLOSE_ICON} color={colors.textMuted} />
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
    ...elevation[3],
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: space.xl,
    paddingTop: space.sm,
  },
  handle: {
    alignSelf: 'center',
    width: sizes.sheetHandle.width,
    height: sizes.sheetHandle.height,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    marginBottom: space.lg,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: space.lg },
  title: { flex: 1 },
  close: {
    width: layout.hitTarget,
    height: layout.hitTarget,
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginRight: -space.sm,
  },
});
