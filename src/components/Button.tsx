import { Text, TouchableOpacity, StyleSheet, ViewStyle } from "react-native";
import { useThemeContext } from "../contexts/ThemeContext";

let LinearGradient: any;
try {
  // optional dependency - if the project doesn't have expo-linear-gradient, fallback will be used
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  LinearGradient = require('expo-linear-gradient').LinearGradient;
} catch (e) {
  LinearGradient = null;
}

export default function Button({
  title,
  onPress,
  style,
}: {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
}) {
  const { colors } = useThemeContext();
  const gradientColors = [colors.accent.purple, colors.accent.pink];

  if (LinearGradient) {
    return (
      <TouchableOpacity onPress={onPress} style={[styles.btn, { shadowColor: colors.shadow }, style]} activeOpacity={0.85}>
        <LinearGradient colors={gradientColors} start={[0, 0]} end={[1, 1]} style={styles.gradient}>
          <Text style={[styles.text, { color: '#fff' }]}>{title}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, { backgroundColor: colors.accent.purple, shadowColor: colors.shadow }, style]} activeOpacity={0.85}>
      <Text style={[styles.text, { color: '#fff' }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 4,
  },
  gradient: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
