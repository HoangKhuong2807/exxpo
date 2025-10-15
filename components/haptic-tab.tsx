import { Pressable } from 'react-native';
import { GestureResponderEvent } from 'react-native';

// Minimal local type to avoid depending on @react-navigation types at compile-time.
type BottomTabBarButtonProps = {
  children?: any;
  accessibilityState?: { selected?: boolean };
  onPress?: ((e: GestureResponderEvent) => void) | null | undefined;
  onPressIn?: ((e: GestureResponderEvent) => void) | null | undefined;
  onPressOut?: ((e: GestureResponderEvent) => void) | null | undefined;
  testID?: string;
};
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export function HapticTab(props: BottomTabBarButtonProps) {
  return (
    <Pressable
      onPressIn={(ev: any) => {
        try {
          // On iOS devices provide a soft haptic feedback.
          if (Platform.OS === 'ios' && Haptics && Haptics.impactAsync) {
            void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
        } catch (e) {
          // swallow haptic errors to avoid crashing tab presses
          // (some environments may not support expo-haptics)
        }
        props.onPressIn?.(ev);
      }}
      onPress={props.onPress}
      onPressOut={props.onPressOut}
      accessibilityState={props.accessibilityState}
      testID={props.testID}
    />
  );
}
