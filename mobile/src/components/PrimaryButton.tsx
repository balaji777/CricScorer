import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { ArrowRightIcon } from '@/components/icons';
import { colors, fontFamily, radius } from '@/theme/tokens';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PrimaryButton({ label, onPress, loading, disabled }: PrimaryButtonProps) {
  const scale = useSharedValue(1);
  const isDisabled = disabled || loading;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={isDisabled}
      onPressIn={() => {
        // Mutating a Reanimated SharedValue's `.value` is the documented API,
        // not a React state mutation — the compiler lint doesn't know that yet.
        // eslint-disable-next-line react-hooks/immutability
        scale.value = withTiming(0.97, { duration: 100 });
      }}
      onPressOut={() => {
        // eslint-disable-next-line react-hooks/immutability
        scale.value = withTiming(1, { duration: 100 });
      }}
      style={[styles.shadowWrap, animatedStyle, isDisabled && styles.disabled]}
    >
      <LinearGradient
        colors={[colors.accent, colors.accentStrong]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.button}
      >
        {loading ? (
          <ActivityIndicator color={colors.onAccent} />
        ) : (
          <View style={styles.content}>
            <Text style={styles.label}>{label}</Text>
            <ArrowRightIcon size={16} color={colors.onAccent} />
          </View>
        )}
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  shadowWrap: {
    marginTop: 6,
    borderRadius: radius.md,
    shadowColor: colors.accent,
    shadowOpacity: 1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  disabled: {
    opacity: 0.6,
  },
  button: {
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopColor: 'rgba(255,255,255,0.25)',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 15,
    color: colors.onAccent,
  },
});
