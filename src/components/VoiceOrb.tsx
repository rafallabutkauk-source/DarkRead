import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { colors } from '../constants/theme';

type Props = { isActive?: boolean };

export function VoiceOrb({ isActive }: Props) {
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!isActive) {
      pulse.setValue(1);
      return;
    }
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.12, duration: 900, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.96, duration: 900, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [isActive, pulse]);

  return (
    <View style={styles.wrapper}>
      <Animated.View style={[styles.orb, styles.orbOuter, { transform: [{ scale: pulse }] }]} />
      <View style={[styles.orb, styles.orbMid]} />
      <View style={[styles.orb, styles.orbInner]}>
        <View style={styles.mic} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', justifyContent: 'center', height: 200 },
  orb: { position: 'absolute', borderRadius: 999 },
  orbOuter: {
    width: 152,
    height: 152,
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accentGlow,
  },
  orbMid: {
    width: 108,
    height: 108,
    backgroundColor: 'rgba(232, 93, 76, 0.22)',
  },
  orbInner: {
    width: 64,
    height: 64,
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 8,
  },
  mic: {
    width: 22,
    height: 32,
    borderRadius: 11,
    backgroundColor: colors.background,
    alignSelf: 'center',
    marginTop: 16,
    opacity: 0.95,
  },
});
